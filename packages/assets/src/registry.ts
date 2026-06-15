import { assertAssetRecord, type AssetRecord, type AssetValidationOptions } from "@vesper/shared";

export type { AssetRecord, AssetValidationOptions } from "@vesper/shared";

export class AssetRegistry {
  private readonly records = new Map<string, AssetRecord>();
  private readonly byCategory = new Map<string, Set<string>>();

  constructor(private readonly options: AssetValidationOptions = {}) {}

  register(record: AssetRecord): this {
    assertAssetRecord(record, this.options);

    if (this.records.has(record.id)) {
      throw new Error(`Asset already registered: ${record.id}`);
    }

    this.records.set(record.id, record);
    this.addCategoryIndex(record);
    return this;
  }

  registerMany(records: readonly AssetRecord[]): this {
    const validatedRecords: AssetRecord[] = [];

    for (const record of records) {
      assertAssetRecord(record, this.options);

      if (this.records.has(record.id) || validatedRecords.some((validated) => validated.id === record.id)) {
        throw new Error(`Asset already registered: ${record.id}`);
      }

      validatedRecords.push(record);
    }

    for (const record of validatedRecords) {
      this.records.set(record.id, record);
      this.addCategoryIndex(record);
    }

    return this;
  }

  unregister(id: string): boolean {
    const record = this.records.get(id);

    if (!record) {
      return false;
    }

    this.records.delete(id);
    this.removeCategoryIndex(record);
    return true;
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

  getByCategory(category: string): readonly AssetRecord[] {
    const ids = this.byCategory.get(category);

    if (!ids) {
      return [];
    }

    return [...ids].map((id) => this.records.get(id)).filter((record): record is AssetRecord => Boolean(record));
  }

  all(): readonly AssetRecord[] {
    return [...this.records.values()];
  }

  clear(): void {
    this.records.clear();
    this.byCategory.clear();
  }

  private addCategoryIndex(record: AssetRecord): void {
    const ids = this.byCategory.get(record.category) ?? new Set<string>();
    ids.add(record.id);
    this.byCategory.set(record.category, ids);
  }

  private removeCategoryIndex(record: AssetRecord): void {
    const ids = this.byCategory.get(record.category);

    if (!ids) {
      return;
    }

    ids.delete(record.id);

    if (ids.size === 0) {
      this.byCategory.delete(record.category);
    }
  }
}

export const registry = new AssetRegistry();
