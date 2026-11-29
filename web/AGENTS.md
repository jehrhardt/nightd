# Instructions for Agents on Web Developments

## Pre-Commit Checklist

- Format the code - `pnpm --dir web run fmt`
- Run all checks - `mise run ci:web`
- Fix all errors and warnings

## Verification

### Automated Tests

ALWAYS use browser tests for testing. Do not create unit tests, create integration tests instead. ALWAYS create tests against the running API.

### Visual Verification

Verify the result visually with screenshots of the running app via the Playwright CLI:

```bash
uv run nightd serve &
pnpm --dir web run dev &
pnpm --dir web exec playwright screenshot --full-page --viewport-size "1280,900" http://localhost:5173/ /tmp/shot.png
```

Inspect the screenshots and only commit once the rendered page matches the intent. Clean up afterwards (stop the servers, remove temporary files).
