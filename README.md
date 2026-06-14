# Vesper Engine

Vesper Engine is a modern visual novel engine designed to feel like Ren'Py while being lighter, smoother, more flexible, and safer

## Stack

- Rendering: PixiJS, WebGL, GPU accelerated rendering
- UI: Next.js, React, CSS, Tailwind CSS
- Scripting: TypeScript DSL
- Tooling: Node.js, TypeScript, Python-ready project layout
- Platforms: Web, Desktop, Mobile

## Package manager support

Vesper Engine supports both pnpm and yarn workspaces

```bash
pnpm install
pnpm dev
pnpm build
pnpm typecheck
pnpm test
```

```bash
yarn install
yarn dev
yarn build
yarn typecheck
yarn test
```

## Principles

- Everything is a command
- UI styling is CSS-first
- Plugins are first-class and overridable
- Assets must be explicitly registered before use
- Rendering, scripting, and UI layers stay separate
- Runtime stays lightweight and production-ready
