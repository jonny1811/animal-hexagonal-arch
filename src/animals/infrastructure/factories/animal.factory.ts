import { v4 as uuidv4 } from 'uuid';

import { Animal } from '../../domain/entities/animal.entity';
import { Cat } from '../../domain/entities/cat.entity';
import { Cow } from '../../domain/entities/cow.entity';
import { Dog } from '../../domain/entities/dog.entity';
import { AnimalType } from '../../domain/enums/animal-type.enum';
import { CreateAnimalDto, IAnimalFactory } from '../../domain/factories/animal.factory.interface';
import { Age } from '../../domain/value-objects/animal-age.vo';
import { AnimalId } from '../../domain/value-objects/animal-id.vo';
import { AnimalName } from '../../domain/value-objects/animal-name.vo';

export class AnimalFactory implements IAnimalFactory {
  createAnimal(dto: CreateAnimalDto): Animal {
    const id = new AnimalId(uuidv4());
    const name = new AnimalName(dto.name);
    const age = new Age(dto.age);

    switch (dto.type) {
      case AnimalType.DOG:
        if (!dto.breed) {
          throw new Error('Breed is required for dogs');
        }
        return new Dog(id, name, age, dto.breed);

      case AnimalType.CAT:
        if (!dto.color) {
          throw new Error('Color is required for cats');
        }
        return new Cat(id, name, age, dto.color);

      case AnimalType.COW:
        if (!dto.weight) {
          throw new Error('Weight is required for cows');
        }
        return new Cow(id, name, age, dto.weight);

      default:
        throw new Error(`Unsupported animal type: ${dto.type}`);
    }
  }
}