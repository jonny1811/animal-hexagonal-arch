import { Animal } from '../entities/animal.entity';
import { AnimalType } from '../enums/animal-type.enum';
import { AnimalId } from '../value-objects/animal-id.vo';

export interface IAnimalRepository {
  save(animal: Animal): Promise<void>;
  findById(id: AnimalId): Promise<Animal | null>;
  findAll(): Promise<Animal[]>;
  findByType(type: AnimalType): Promise<Animal[]>;
  delete(id: AnimalId): Promise<void>;
}
