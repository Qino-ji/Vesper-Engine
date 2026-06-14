# Plugin Guide

Plugins live in `plugins/*` and follow this structure:

```text
plugins/
└── plugin-name/
    ├── index.ts
    ├── package.json
    └── styles.css
```

Plugin entry:

```ts
export default {
  name: "PluginName",
  init(api) {}
}
```

Plugin requirements:

- `name` must be a non-empty string.
- `init` must accept the plugin API.
- Plugins must validate their own configuration before changing engine state.
- Plugins must not execute untrusted code directly.
- Plugins must keep runtime overhead low.

Install by placing the plugin under `plugins/plugin-name`. No extra installation step is required.
