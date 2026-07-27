import { DBRecord } from './schema';

export abstract class ORMModel<T extends DBRecord> {
  protected record: T;

  constructor(record: T) {
    this.record = { ...record };
  }

  get id(): string { return this.record.id; }
  get data(): T { return { ...this.record }; }

  // SOFT DELETION
  softDelete(deletedBy: string): void {
    this.record.isDeleted = true;
    this.record.updatedAt = new Date().toISOString();
    this.record.updatedBy = deletedBy;
    this.record.version += 1;
  }

  // VERSION TRACKING
  incrementVersion(updatedBy: string): void {
    this.record.updatedAt = new Date().toISOString();
    this.record.updatedBy = updatedBy;
    this.record.version += 1;
  }

  updateFields(fields: Partial<T>, updatedBy: string): void {
    this.record = {
      ...this.record,
      ...fields,
      updatedAt: new Date().toISOString(),
      updatedBy,
    };
    this.record.version += 1;
  }
}
