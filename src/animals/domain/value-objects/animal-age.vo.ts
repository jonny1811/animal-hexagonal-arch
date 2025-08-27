export class Age {
  constructor(private readonly value: number) {
    if (value < 0 || value > 50) {
      throw new Error('Age must be between 0 and 50 years');
    }
  }

  getValue(): number {
    return this.value;
  }
}
