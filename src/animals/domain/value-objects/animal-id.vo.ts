export class AnimalId {
  constructor(private readonly value: string) {
    if (!value || value.trim().length === 0) {
      throw new Error('Animal ID cannot be empty');
    }
  }

  getValue(): string {
    return this.value;
  }

  equals(other: AnimalId): boolean {
    return this.value === other.value;
  }
}
