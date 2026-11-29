import { Show, createEffect, createSignal } from "solid-js";

interface HealthResponse {
  status: string;
}

function App() {
  const [status, setStatus] = createSignal<string | null>(null);
  const [error, setError] = createSignal<string | null>(null);
  const [loading, setLoading] = createSignal(true);

  createEffect(
    () => {},
    () => {
      const controller = new AbortController();

      async function loadHealth() {
        try {
          const response = await fetch("/api/health", { signal: controller.signal });
          if (!response.ok) {
            throw new Error(`Request failed (${response.status})`);
          }
          const data = (await response.json()) as HealthResponse;
          setStatus(data.status);
          setError(null);
        } catch (err: unknown) {
          if (err instanceof DOMException && err.name === "AbortError") {
            return;
          }
          setError(err instanceof Error ? err.message : "Unknown error");
        } finally {
          setLoading(false);
        }
      }

      void loadHealth();
      return () => controller.abort();
    },
  );

  return (
    <main class="flex min-h-screen items-center justify-center bg-base-200 p-6">
      <div class="card w-full max-w-md bg-base-100 shadow-xl">
        <div class="card-body items-center gap-4 text-center">
          <h1 class="card-title text-2xl">Hello, world!</h1>
          <p class="text-base-content/70">nightd API status</p>
          <Show
            when={!loading()}
            fallback={<span class="loading loading-spinner loading-md" aria-label="Loading" />}
          >
            <Show
              when={error()}
              fallback={
                <span class="badge badge-success badge-lg" data-testid="health-status">
                  {status()}
                </span>
              }
            >
              {(err) => (
                <span class="badge badge-error badge-lg" data-testid="health-error">
                  {err()}
                </span>
              )}
            </Show>
          </Show>
        </div>
      </div>
    </main>
  );
}

export default App;
