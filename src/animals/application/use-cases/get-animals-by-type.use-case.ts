import { Inject } from '@nestjs/common';
import { Animal } from '../../domain/entities/animal.entity';
import { AnimalType } from '../../domain/enums/animal-type.enum';
import type { IAnimalRepository, IPaginatedResult, IPaginationOptions } from '../../domain/repositories/animal.repository.interface';

export class GetAnimalsByTypeUseCase {
  constructor(
    @Inject('IAnimalRepository')
    private readonly animalRepository: IAnimalRepository,
  ) {}

  async execute(type: AnimalType, pagination?: IPaginationOptions): Promise<IPaginatedResult<Animal>> {
    return await this.animalRepository.findByType(type, pagination);
  }
}
