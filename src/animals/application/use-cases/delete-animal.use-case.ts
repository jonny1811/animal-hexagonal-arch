import { Inject, Logger } from '@nestjs/common';
import type { IAnimalRepository } from '../../domain/repositories/animal.repository.interface';
import { AnimalId } from '../../domain/value-objects/animal-id.vo';

export class DeleteAnimalUseCase {
  private readonly logger = new Logger(DeleteAnimalUseCase.name);

  constructor(
    @Inject('IAnimalRepository')
    private readonly animalRepository: IAnimalRepository,
  ) {}

  async execute(id: string): Promise<void> {
    const animalId = new AnimalId(id);
    const animal = await this.animalRepository.findById(animalId);

    if (!animal) {
      this.logger.error('Animal not found');
      throw new Error('Animal not found');
    }

    await this.animalRepository.delete(animalId);
    this.logger.log(`Deleted animal with ID: ${animalId}`);
  }
}
