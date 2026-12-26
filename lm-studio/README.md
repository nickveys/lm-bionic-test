# NEON//TASKS — Cyberpunk Todo

Testing out LM Studio Bionic.

A simple React + Vite todo app with a cyberpunk theme. Add, complete, edit
(double-click or ✎), delete, filter (all / active / completed), and purge
cleared tasks.

**No persistence.** All state lives in React `useState` only —
no `localStorage`, no `sessionStorage`, no backend. Refresh the page and
the grid resets to the seed tasks.

With [mise](https://mise.jdx.dev/) installed, trust and install it once:

```sh
mise trust .mise/config.toml
mise install
node --version
```

Every `npm` command below then runs under that pinned version automatically
when run from this directory.

## Run

```sh
npm install
npm run dev      # http://localhost:5173
```

## Build

```sh
npm run build    # outputs dist/
npm run preview  # serve the production build locally
```

## Lint

```sh
npm run lint
```
