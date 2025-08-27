import { AnimalType } from '../enums/animal-type.enum';
import { Age } from '../value-objects/animal-age.vo';
import { AnimalId } from '../value-objects/animal-id.vo';
import { AnimalName } from '../value-objects/animal-name.vo';

export abstract class Animal {
  constructor(
    protected id: AnimalId,
    protected name: AnimalName,
    protected age: Age,
    protected type: AnimalType
  ) {}

  getId(): AnimalId {
    return this.id;
  }

  getName(): AnimalName {
    return this.name;
  }

  getAge(): Age {
    return this.age;
  }

  getType(): AnimalType {
    return this.type;
  }

  abstract emitSound(): string;
  abstract getAttributes(): Record<string, any>;

  // Método público para obtener el sonido
  makeSound(): string {
    return this.emitSound();
  }

  toJSON() {
    return {
      id: this.id.getValue(),
      name: this.name.getValue(),
      age: this.age.getValue(),
      type: this.type,
      sound: this.emitSound(),
      attributes: this.getAttributes()
    };
  }
}
