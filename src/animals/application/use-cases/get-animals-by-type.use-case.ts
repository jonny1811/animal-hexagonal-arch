import { Inject, Logger } from '@nestjs/common';
import { Animal } from '../../domain/entities/animal.entity';
import { AnimalType } from '../../domain/enums/animal-type.enum';
import type { IAnimalRepository, IPaginatedResult, IPaginationOptions } from '../../domain/repositories/animal.repository.interface';

export class GetAnimalsByTypeUseCase {
  private readonly logger = new Logger(GetAnimalsByTypeUseCase.name);

  constructor(
    @Inject('IAnimalRepository')
    private readonly animalRepository: IAnimalRepository,
  ) {}

  async execute(type: AnimalType, pagination?: IPaginationOptions): Promise<IPaginatedResult<Animal>> {
    this.logger.log(`Find an animal by Type: ${type}`);
    return await this.animalRepository.findByType(type, pagination);
  }
}
