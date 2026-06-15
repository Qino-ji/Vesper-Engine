export type AssetCategory =
  | "backgrounds"
  | "characters"
  | "audio"
  | "music"
  | "sfx"
  | "effects"
  | "fonts"
  | "video"
  | (string & {});

export type AssetPreloadStrategy = "auto" | "metadata" | "none";

export interface AssetRecord {
  id: string;
  category: AssetCategory;
  src: string;
  type?: string;
  preload?: AssetPreloadStrategy;
  tags?: readonly string[];
  metadata?: Readonly<Record<string, unknown>>;
}

export interface AssetValidationOptions {
  allowedProtocols?: readonly string[];
  allowRelative?: boolean;
}

export class AssetValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AssetValidationError";
  }
}

const blockedProtocols = new Set(["data:", "javascript:", "vbscript:", "file:"]);

export function assertAssetRecord(record: AssetRecord, options: AssetValidationOptions = {}): asserts record is AssetRecord {
  if (typeof record.id !== "string" || record.id.trim().length === 0) {
    throw new AssetValidationError("Asset id is required");
  }

  if (typeof record.category !== "string" || record.category.trim().length === 0) {
    throw new AssetValidationError("Asset category is required");
  }

  if (typeof record.src !== "string" || record.src.trim().length === 0) {
    throw new AssetValidationError("Asset source is required");
  }

  if (record.preload !== undefined && !["auto", "metadata", "none"].includes(record.preload)) {
    throw new AssetValidationError("Asset preload must be auto, metadata, or none");
  }

  validateAssetSource(record.src, options);
}

export function validateAssetSource(src: string, options: AssetValidationOptions = {}): void {
  const trimmed = src.trim();
  const allowedProtocols = (options.allowedProtocols ?? ["http:", "https:"]).map((protocol) => protocol.toLowerCase().replace(/:$/, ":"));
  const allowRelative = options.allowRelative ?? true;

  if (/[\u0000-\u001f\u007f]/.test(trimmed)) {
    throw new AssetValidationError("Asset source contains control characters");
  }

  const protocol = trimmed.match(/^([a-z][a-z\d+\-.]*):/i)?.[1]?.toLowerCase();

  if (protocol) {
    const normalized = `${protocol}:`;

    if (blockedProtocols.has(normalized) || !allowedProtocols.includes(normalized)) {
      throw new AssetValidationError(`Asset source protocol is not allowed: ${protocol}`);
    }

    return;
  }

  if (!allowRelative) {
    throw new AssetValidationError("Relative asset sources are not allowed");
  }
}
