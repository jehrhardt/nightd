# Instructions for Agents on Documentation

## Pre-Commit Checklist

- Run all checks - `mise run ci:docs`
- Fix all errors and warnings

## Verification

### Visual Verification

Verify the result visually with screenshots of the built site via the Playwright CLI:

```bash
uvx zensical build --clean
python3 -m http.server 8123 -d site &
pnpm --dir web exec playwright screenshot --full-page --viewport-size "1280,900" http://127.0.0.1:8123/ /tmp/shot.png
```

Inspect the screenshots and only commit once the rendered page matches the intent. Clean up afterwards (stop the server, remove temporary files).
