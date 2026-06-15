import type { AssetRecord } from "@vesper/assets";

export const demoAssets: readonly AssetRecord[] = [
  {
    id: "bg-night",
    category: "backgrounds",
    src: "radial-gradient(circle at top left, #312e81, #020617 58%, #000 100%)",
    type: "css",
    preload: "auto"
  },
  {
    id: "bg-lab",
    category: "backgrounds",
    src: "linear-gradient(135deg, #0f172a 0%, #0e7490 48%, #111827 100%)",
    type: "css",
    preload: "auto"
  },
  {
    id: "elara",
    category: "characters",
    src: "linear-gradient(135deg, #38bdf8, #2563eb)",
    type: "css",
    preload: "metadata"
  },
  {
    id: "elara-happy",
    category: "characters",
    src: "linear-gradient(135deg, #67e8f9, #2563eb)",
    type: "css",
    preload: "metadata"
  },
  {
    id: "ren",
    category: "characters",
    src: "linear-gradient(135deg, #fb923c, #dc2626)",
    type: "css",
    preload: "metadata"
  },
  {
    id: "ren-serious",
    category: "characters",
    src: "linear-gradient(135deg, #fdba74, #7f1d1d)",
    type: "css",
    preload: "metadata"
  }
];
