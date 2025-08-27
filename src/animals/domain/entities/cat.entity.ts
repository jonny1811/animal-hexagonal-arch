import { AnimalType } from '../enums/animal-type.enum';
import { Age } from '../value-objects/animal-age.vo';
import { AnimalId } from '../value-objects/animal-id.vo';
import { AnimalName } from '../value-objects/animal-name.vo';
import { Animal } from './animal.entity';

export class Cat extends Animal {
  constructor(
    id: AnimalId,
    name: AnimalName,
    age: Age,
    private color: string,
  ) {
    super(id, name, age, AnimalType.CAT);
    if (!color || color.trim().length === 0) {
      throw new Error('Cat color cannot be empty');
    }
  }

  emitSound(): string {
    return 'Meow!';
  }

  getAttributes(): Record<string, any> {
    return {
      color: this.color,
      independence: 'High',
      sleepHours: '16-20 per day',
    };
  }

  updateColor(newColor: string): void {
    if (!newColor || newColor.trim().length === 0) {
      throw new Error('Cat color cannot be empty');
    }
    this.color = newColor;
  }

  getColor(): string {
    return this.color;
  }
}
