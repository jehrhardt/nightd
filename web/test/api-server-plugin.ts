import { type ChildProcess, spawn } from "node:child_process";
import net from "node:net";
import path from "node:path";
import type { Plugin, ProxyOptions } from "vite";

async function getFreePort(): Promise<number> {
  return await new Promise((resolve, reject) => {
    const server = net.createServer();
    server.unref();
    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      if (address === null || typeof address === "string") {
        server.close(() => reject(new Error("Failed to determine free port")));
        return;
      }
      const { port } = address;
      server.close((err) => (err ? reject(err) : resolve(port)));
    });
  });
}

async function waitForHealth(
  url: string,
  child: ChildProcess,
  getStderr: () => string,
): Promise<void> {
  const deadline = Date.now() + 10_000;
  while (Date.now() < deadline) {
    if (child.exitCode !== null) {
      throw new Error(
        `nightd exited early with code ${child.exitCode}: ${getStderr().trim() || "no output"}`,
      );
    }
    try {
      const response = await fetch(`${url}/api/health`);
      if (response.ok) {
        return;
      }
    } catch {
      // Server not listening yet.
    }
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
  throw new Error(`Timed out waiting for nightd at ${url}: ${getStderr().trim()}`);
}

async function stopProcess(child: ChildProcess): Promise<void> {
  if (child.exitCode !== null) {
    return;
  }
  await new Promise<void>((resolve) => {
    const forceKillTimer = setTimeout(() => {
      if (child.exitCode === null) {
        child.kill("SIGKILL");
      }
    }, 3000);
    child.once("exit", () => {
      clearTimeout(forceKillTimer);
      resolve();
    });
    child.kill("SIGTERM");
  });
}

export function testApiServerPlugin(apiProxy: ProxyOptions): Plugin {
  let child: ChildProcess | undefined;

  return {
    name: "nightd-test-api-server",
    apply: (_config, env) => env.mode === "test",
    async configureServer(server) {
      if (process.env.NIGHTD_API_URL) {
        apiProxy.target = process.env.NIGHTD_API_URL;
        return;
      }

      const port = await getFreePort();
      const apiUrl = `http://127.0.0.1:${port}`;
      const repoRoot = path.resolve(import.meta.dirname, "../..");

      let stderr = "";
      const proc = spawn(
        "uv",
        ["run", "nightd", "serve", "--host", "127.0.0.1", "--port", String(port)],
        {
          cwd: repoRoot,
          stdio: ["ignore", "ignore", "pipe"],
        },
      );
      child = proc;
      proc.stderr?.on("data", (chunk: Buffer) => {
        stderr += chunk.toString();
      });

      const onExit = () => {
        if (proc.exitCode === null) {
          proc.kill("SIGKILL");
        }
      };
      process.once("exit", onExit);

      try {
        await waitForHealth(apiUrl, proc, () => stderr);
      } catch (err) {
        process.off("exit", onExit);
        await stopProcess(proc);
        throw err;
      }

      apiProxy.target = apiUrl;

      const originalClose = server.close.bind(server);
      server.close = async () => {
        process.off("exit", onExit);
        try {
          if (child) {
            await stopProcess(child);
            child = undefined;
          }
        } finally {
          await originalClose();
        }
      };
    },
  };
}
