import { Inject } from "@nestjs/common";
import type { IAnimalRepository } from "../../domain/repositories/animal.repository.interface";
import { AnimalId } from "../../domain/value-objects/animal-id.vo";

export class DeleteAnimalUseCase {
  constructor(
    @Inject('IAnimalRepository')
    private readonly animalRepository: IAnimalRepository,
  ) {}

  async execute(id: string): Promise<void> {
    const animalId = new AnimalId(id);
    const animal = await this.animalRepository.findById(animalId);
    
    if (!animal) {
      throw new Error('Animal not found');
    }

    await this.animalRepository.delete(animalId);
  }
}