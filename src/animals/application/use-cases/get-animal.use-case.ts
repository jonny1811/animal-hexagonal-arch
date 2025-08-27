import { AnimalId } from '../../domain/value-objects/animal-id.vo';
import { Animal } from '../../domain/entities/animal.entity';
import type { IAnimalRepository } from '../../domain/repositories/animal.repository.interface';
import { Inject } from '@nestjs/common';

export class GetAnimalUseCase {
  constructor(
    @Inject('IAnimalRepository')
    private readonly animalRepository: IAnimalRepository,
  ) {}

  async execute(id: string): Promise<Animal | null> {
    const animalId = new AnimalId(id);
    return await this.animalRepository.findById(animalId);
  }
}
