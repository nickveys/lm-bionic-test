# LM//BIONIC

A hub for two independent cyberpunk todo apps. No persistence anywhere:
state lives only in memory, so a refresh wipes the deck.

## Live site

| App | URL |
| --- | --- |
| Landing page | https://nickveys.github.io/lm-bionic-test/ |
| `lm-studio` | https://nickveys.github.io/lm-bionic-test/lm-studio/ |
| `gh-copilot` | https://nickveys.github.io/lm-bionic-test/gh-copilot/ |

## Apps

- **`lm-studio/`** — the original neon todo app. See [`lm-studio/README.md`](lm-studio/README.md).
- **`gh-copilot/`** — a second, independently built terminal-style task queue
  (add, complete, delete, filters, purge completed).
- **Root** — the Vite+React landing page linking to both apps.

Each app is a self-contained Vite + React project with its own
`package.json`, `vite.config.js` (`base: './'`, so builds work at any
subpath), and lockfile.

## Development

Node is pinned once, at the repo root, via mise (`.mise/config.toml`, Node
24.24.0) and shared by all three apps — there are no per-app mise files.
With mise installed, run from any app directory:

```sh
cd lm-studio   # or gh-copilot, or the repo root for the landing page
npm ci
npm run dev    # local dev server
npm run build  # production build into dist/
npm run lint   # oxlint
```

## Deployment

Pushing to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):
it builds the landing page, `lm-studio/`, and `gh-copilot/`, assembles them
into a single Pages artifact (`dist/`, `dist/lm-studio/`, `dist/gh-copilot/`),
and deploys via `actions/deploy-pages`.