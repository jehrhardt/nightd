import { render } from "@solidjs/web";
import { afterEach, describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import App from "./App.tsx";

describe("App", () => {
  let dispose: (() => void) | undefined;

  afterEach(() => {
    dispose?.();
    dispose = undefined;
    document.body.innerHTML = "";
  });

  it("renders hello world and displays the API health status", async () => {
    const container = document.createElement("div");
    document.body.append(container);
    dispose = render(() => <App />, container);

    await expect.element(page.getByRole("heading", { name: "Hello, world!" })).toBeVisible();
    await expect.element(page.getByTestId("health-status")).toHaveTextContent("ok");
  });
});
