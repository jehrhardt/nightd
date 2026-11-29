# Instructions for Agents

## Credentials

CRITICAL: NEVER try to read or write to `.env`. ALWAYS ask the user to modify it.

## Committing

### Pre-commit Checklist

Before committing changes on code, tests or dependencies do the following tasks:

- Format the code - `uv run ruff format`
- Run all checks - `mise run ci:api`
- Fix all errors and warnings

### Commit Messages

Use conventional commits for all commit messages.
