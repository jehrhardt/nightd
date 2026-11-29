# nightd

### Prerequisites

- [uv](https://docs.astral.sh/uv/getting-started/installation/)
- [Node.js](https://nodejs.org/) (LTS) and [pnpm](https://pnpm.io/installation)

### Setup

Install Python dependencies:

```bash
uv sync
```

Install web UI dependencies and Playwright Chromium:

```bash
pnpm --dir web install
pnpm --dir web exec playwright install chromium
```

### Development

Run the CLI / API server:

```bash
uv run nightd serve
```

Run the web UI dev server:

```bash
pnpm --dir web run dev
```

### Run the docs

```bash
uvx zensical serve
```

## Contributing

Request features on [Discord](https://discord.gg/XzwUyUQZ9r). We don’t accept external pull requests.
