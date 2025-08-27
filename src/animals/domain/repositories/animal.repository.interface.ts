import { Animal } from '../entities/animal.entity';
import { AnimalType } from '../enums/animal-type.enum';
import { AnimalId } from '../value-objects/animal-id.vo';

export interface IPaginationOptions {
  page: number;
  limit: number;
}

export interface IPaginatedResult<T> {
  items: T[];
  totalItems: number;
  totalPages: number;
  currentPage: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface IAnimalRepository {
  save(animal: Animal): Promise<void>;
  findById(id: AnimalId): Promise<Animal | null>;
  findAll(pagination?: IPaginationOptions): Promise<IPaginatedResult<Animal>>;
  findByType(type: AnimalType, pagination?: IPaginationOptions): Promise<IPaginatedResult<Animal>>;
  update(animal: Animal): Promise<void>;
  delete(id: AnimalId): Promise<void>;
}
