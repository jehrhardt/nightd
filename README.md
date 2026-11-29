# nightd

### Prerequisites

- [mise](https://mise.jdx.dev/installing-mise.html)

### Setup

Install the development tools and project dependencies with mise:

```bash
mise trust
mise install
mise run setup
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

### Checks

Run all CI checks (API, web UI, and docs):

```bash
mise run ci
```

### Run the docs

```bash
uvx zensical serve
```

## Contributing

Request features on [Discord](https://discord.gg/XzwUyUQZ9r). We don’t accept external pull requests.
