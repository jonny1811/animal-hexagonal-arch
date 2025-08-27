import { AnimalType } from '../enums/animal-type.enum';
import { Age } from '../value-objects/animal-age.vo';
import { AnimalId } from '../value-objects/animal-id.vo';
import { AnimalName } from '../value-objects/animal-name.vo';
import { Animal } from './animal.entity';

export class Cow extends Animal {
  constructor(
    id: AnimalId,
    name: AnimalName,
    age: Age,
    private weight: number,
  ) {
    super(id, name, age, AnimalType.COW);
    if (weight <= 0 || weight > 2000) {
      throw new Error('Cow weight must be between 1 and 2000 kg');
    }
  }

  emitSound(): string {
    return 'Moo!';
  }

  getAttributes(): Record<string, any> {
    return {
      weight: this.weight,
      milkProduction: `${Math.round(this.weight * 0.02)} liters/day`,
      diet: 'Herbivore',
    };
  }

  updateWeight(newWeight: number): void {
    if (newWeight <= 0 || newWeight > 2000) {
      throw new Error('Cow weight must be between 1 and 2000 kg');
    }
    this.weight = newWeight;
  }

  getWeight(): number {
    return this.weight;
  }
}
