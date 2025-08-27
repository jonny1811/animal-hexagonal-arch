import { Animal } from "../../domain/entities/animal.entity";
import { AnimalType } from "../../domain/enums/animal-type.enum";
import { IAnimalRepository } from "../../domain/repositories/animal.repository.interface";
import { AnimalId } from "../../domain/value-objects/animal-id.vo";

export class InMemoryAnimalRepository implements IAnimalRepository {
  private animals: Map<string, Animal> = new Map();

  async save(animal: Animal): Promise<void> {
    this.animals.set(animal.getId().getValue(), animal);
  }

  async findById(id: AnimalId): Promise<Animal | null> {
    return this.animals.get(id.getValue()) || null;
  }

  async findAll(): Promise<Animal[]> {
    return Array.from(this.animals.values());
  }

  async findByType(type: AnimalType): Promise<Animal[]> {
    return Array.from(this.animals.values()).filter(
      animal => animal.getType() === type
    );
  }

  async delete(id: AnimalId): Promise<void> {
    this.animals.delete(id.getValue());
  }
}