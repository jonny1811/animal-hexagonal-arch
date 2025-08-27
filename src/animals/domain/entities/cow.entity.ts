import { AnimalType } from "../enums/animal-type.enum";
import { Age } from "../value-objects/animal-age.vo";
import { AnimalId } from "../value-objects/animal-id.vo";
import { AnimalName } from "../value-objects/animal-name.vo";
import { Animal } from "./animal.entity";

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

  makeSound(): string {
    return 'Moo!';
  }

  getSpecialAttribute(): string {
    return `Weight: ${this.weight} kg`;
  }

  getWeight(): number {
    return this.weight;
  }
}
