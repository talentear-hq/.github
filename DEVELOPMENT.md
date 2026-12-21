# Development

This repository contains shared community policies, templates, and GitHub automation. For the organization workflow, see [CONTRIBUTING.md](CONTRIBUTING.md).

## Local setup

Use Node.js and pnpm versions that satisfy [package.json](package.json). Run `pnpm install` to install dependencies and set up the pre-commit hook. Install [mise](https://mise.jdx.dev/) and run `mise install` to install the same additional linters as CI.

## Validation

Run `pnpm run check` for all repository checks.

- `pnpm run lint` checks Markdown, YAML, issue and discussion form schemas, local links and fragments, and GitHub Actions workflows. Link checks run offline and do not verify external URLs.
- `pnpm run format:check` checks formatting. Use `pnpm run format` to apply it.

Form schemas are downloaded from SchemaStore on first use and cached in `.schema-cache/`. Delete that directory to refresh them.

The pre-commit hook checks staged files. GitHub Actions runs `pnpm run check` for pull requests.

When editing a GitHub form, verify its appearance in a consuming repository that inherits it.
