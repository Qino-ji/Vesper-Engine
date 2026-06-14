# Architecture

Vesper Engine is split into thin packages so rendering, scripting, UI, assets, plugins, and tooling can evolve independently.

## Packages

### `@vesper/shared`

Shared types, command interfaces, plugin contracts, transition contracts, and validation helpers.

### `@vesper/assets`

Explicit asset registry. Assets must be registered before use and invalid references fail immediately.

### `@vesper/renderer`

PixiJS/WebGL renderer and transition registry. Built-in transitions are `fade`, `dissolve`, `slide-left`, `slide-right`, `zoom`, and `shake`.

### `@vesper/scripting`

TypeScript DSL parser and executor. Scripts are represented as typed command data and executed through a runtime adapter.

### `@vesper/core`

Engine composition layer. It wires commands, assets, plugins, and runtime services together.

### `@vesper/ui`

Next.js UI shell. Styling is CSS-first and can be overridden with CSS, SCSS, or Tailwind.

### `@vesper/plugins`

Plugin loading API and validation.

### `@vesper/cli`

Command-line entry point for engine operations.

## Runtime goals

- 60 FPS minimum
- Low memory usage
- Fast startup
- Fast scene transitions
- No unnecessary rerenders
- No blocking runtime operations
- Sandboxed execution where untrusted code is involved
