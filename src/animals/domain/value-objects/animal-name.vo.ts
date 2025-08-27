export class AnimalName {
  constructor(private readonly value: string) {
    if (!value || value.trim().length < 2) {
      throw new Error('Animal name must have at least 2 characters');
    }
  }

  getValue(): string {
    return this.value;
  }
}
