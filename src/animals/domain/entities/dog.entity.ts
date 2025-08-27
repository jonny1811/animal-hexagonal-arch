import { AnimalType } from '../enums/animal-type.enum';
import { Age } from '../value-objects/animal-age.vo';
import { AnimalId } from '../value-objects/animal-id.vo';
import { AnimalName } from '../value-objects/animal-name.vo';
import { Animal } from './animal.entity';

export class Dog extends Animal {
  constructor(
    id: AnimalId,
    name: AnimalName,
    age: Age,
    private breed: string,
  ) {
    super(id, name, age, AnimalType.DOG);
    if (!breed || breed.trim().length === 0) {
      throw new Error('Dog breed cannot be empty');
    }
  }

  emitSound(): string {
    return 'Woof!';
  }

  getAttributes(): Record<string, any> {
    return {
      breed: this.breed,
      energyLevel: 'High',
      loyalty: 'Very High',
    };
  }

  updateBreed(newBreed: string): void {
    if (!newBreed || newBreed.trim().length === 0) {
      throw new Error('Dog breed cannot be empty');
    }
    this.breed = newBreed;
  }

  getBreed(): string {
    return this.breed;
  }
}
