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

  makeSound(): string {
    return 'Woof!';
  }

  getSpecialAttribute(): string {
    return `Breed: ${this.breed}`;
  }

  getBreed(): string {
    return this.breed;
  }
}
