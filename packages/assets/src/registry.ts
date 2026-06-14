import { assertAssetRecord, type AssetRecord } from "@vesper/shared";

export class AssetRegistry {
  private readonly records = new Map<string, AssetRecord>();

  register(record: AssetRecord): this {
    assertAssetRecord(record);

    if (this.records.has(record.id)) {
      throw new Error(`Asset already registered: ${record.id}`);
    }

    this.records.set(record.id, record);
    return this;
  }

  get(id: string): AssetRecord {
    const record = this.records.get(id);

    if (!record) {
      throw new Error(`Asset not registered: ${id}`);
    }

    return record;
  }

  has(id: string): boolean {
    return this.records.has(id);
  }

  all(): readonly AssetRecord[] {
    return [...this.records.values()];
  }
}

export const registry = new AssetRegistry();
