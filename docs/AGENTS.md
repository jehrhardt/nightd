# Instructions for Agents on Documentation

## Pre-Commit Checklist

Before committing changes on the documentation or page overrides, run all checks and fix all errors and warnings:

- `mise run ci:docs`

## Visual Verification

Verify the result visually with screenshots of the built site using the Playwright CLI installed in `web`:

```bash
python3 -m http.server 8123 -d site &
pnpm --dir web exec playwright screenshot --full-page --viewport-size "1280,900" http://127.0.0.1:8123/ /tmp/shot.png
```

Inspect the screenshots and only commit once the rendered page matches the intent. Clean up afterwards (stop the server, remove temporary files).
