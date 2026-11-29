import { render } from "@solidjs/web";
import { afterEach, describe, expect, it, vi } from "vitest";
import { page } from "vitest/browser";
import App from "./App.tsx";

describe("App", () => {
  let dispose: (() => void) | undefined;

  afterEach(() => {
    dispose?.();
    dispose = undefined;
    document.body.innerHTML = "";
    vi.restoreAllMocks();
  });

  it("renders hello world and displays the API health status", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ status: "ok" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );

    const container = document.createElement("div");
    document.body.append(container);
    dispose = render(() => <App />, container);

    await expect.element(page.getByRole("heading", { name: "Hello, world!" })).toBeVisible();
    await expect.element(page.getByTestId("health-status")).toHaveTextContent("ok");
    expect(fetchSpy).toHaveBeenCalledWith(
      "/api/health",
      expect.objectContaining({ signal: expect.any(AbortSignal) }),
    );
  });

  it("displays an error when the health check fails", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(null, { status: 503 }));

    const container = document.createElement("div");
    document.body.append(container);
    dispose = render(() => <App />, container);

    await expect
      .element(page.getByTestId("health-error"))
      .toHaveTextContent("Request failed (503)");
  });
});
