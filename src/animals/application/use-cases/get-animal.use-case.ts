import { Inject, Logger } from '@nestjs/common';
import { AnimalId } from '../../domain/value-objects/animal-id.vo';
import { Animal } from '../../domain/entities/animal.entity';
import type { IAnimalRepository } from '../../domain/repositories/animal.repository.interface';

export class GetAnimalUseCase {
  private readonly logger = new Logger(GetAnimalUseCase.name);

  constructor(
    @Inject('IAnimalRepository')
    private readonly animalRepository: IAnimalRepository,
  ) {}

  async execute(id: string): Promise<Animal | null> {
    this.logger.log(`Find an animal by ID: ${id}`)
    const animalId = new AnimalId(id);
    return await this.animalRepository.findById(animalId);
  }
}
