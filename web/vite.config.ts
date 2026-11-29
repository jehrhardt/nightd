import solid from "@solidjs/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import { playwright } from "@vitest/browser-playwright";
import type { ProxyOptions } from "vite";
import { defineConfig } from "vitest/config";
import { testApiServerPlugin } from "./test/api-server-plugin.ts";

const apiProxy: ProxyOptions = {
  target: process.env.NIGHTD_API_URL ?? "http://127.0.0.1:8000",
  changeOrigin: true,
};

export default defineConfig({
  plugins: [tailwindcss(), solid(), testApiServerPlugin(apiProxy)],
  server: {
    proxy: {
      "/api": apiProxy,
    },
  },
  test: {
    browser: {
      enabled: true,
      provider: playwright(),
      headless: true,
      instances: [{ browser: "chromium" }],
    },
  },
});
