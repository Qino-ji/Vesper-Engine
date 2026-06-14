export type AssetCategory = "backgrounds" | "characters" | "audio" | (string & {});

export interface AssetRecord {
  id: string;
  category: AssetCategory;
  src: string;
}

export class AssetValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AssetValidationError";
  }
}

export function assertAssetRecord(record: AssetRecord): asserts record is AssetRecord {
  if (typeof record.id !== "string" || record.id.trim().length === 0) {
    throw new AssetValidationError("Asset id is required");
  }

  if (typeof record.category !== "string" || record.category.trim().length === 0) {
    throw new AssetValidationError("Asset category is required");
  }

  if (typeof record.src !== "string" || record.src.trim().length === 0) {
    throw new AssetValidationError("Asset source is required");
  }
}
