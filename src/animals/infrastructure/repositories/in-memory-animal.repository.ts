import { Animal } from '../../domain/entities/animal.entity';
import { AnimalType } from '../../domain/enums/animal-type.enum';
import {
  IAnimalRepository,
  IPaginatedResult,
  IPaginationOptions,
} from '../../domain/repositories/animal.repository.interface';
import { AnimalId } from '../../domain/value-objects/animal-id.vo';

export class InMemoryAnimalRepository implements IAnimalRepository {
  private animals: Map<string, Animal> = new Map();

  async save(animal: Animal): Promise<void> {
    this.animals.set(animal.getId().getValue(), animal);
  }

  async findById(id: AnimalId): Promise<Animal | null> {
    return this.animals.get(id.getValue()) || null;
  }

  async findAll(
    pagination?: IPaginationOptions,
  ): Promise<IPaginatedResult<Animal>> {
    const animals = Array.from(this.animals.values());
    return this.paginate(animals, pagination);
  }

  async findByType(
    type: AnimalType,
    pagination?: IPaginationOptions,
  ): Promise<IPaginatedResult<Animal>> {
    const animals = Array.from(this.animals.values()).filter(
      (animal) => animal.getType() === type,
    );
    return this.paginate(animals, pagination);
  }

  async update(animal: Animal): Promise<void> {
    const existingAnimal = this.animals.get(animal.getId().getValue());
    if (!existingAnimal) {
      throw new Error('Animal not found');
    }
    this.animals.set(animal.getId().getValue(), animal);
  }

  async delete(id: AnimalId): Promise<void> {
    this.animals.delete(id.getValue());
  }

  private paginate(
    animals: Animal[],
    pagination?: IPaginationOptions,
  ): IPaginatedResult<Animal> {
    if (!pagination) {
      return {
        items: animals,
        totalItems: animals.length,
        totalPages: 1,
        currentPage: 1,
        hasNextPage: false,
        hasPreviousPage: false,
      };
    }

    const { page, limit } = pagination;
    const totalItems = animals.length;
    const totalPages = Math.ceil(totalItems / limit);
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const items = animals.slice(startIndex, endIndex);

    return {
      items,
      totalItems,
      totalPages,
      currentPage: page,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
    };
  }
}
