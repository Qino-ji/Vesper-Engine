# Asset Guide

Vesper Engine requires explicit asset registration. Runtime asset discovery is prohibited.

Assets are grouped by category:

- `backgrounds`
- `characters`
- `audio`

Example:

```ts
export const assets = {
  backgrounds: {},
  characters: {},
  audio: {}
}
```

Rules:

- Register assets before use.
- Invalid asset references fail immediately.
- Asset IDs must be unique.
- Asset sources must be non-empty.
- Asset validation must happen before rendering or scripting uses an asset.
