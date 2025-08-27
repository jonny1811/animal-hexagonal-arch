import { Inject } from '@nestjs/common';
import { Animal } from '../../domain/entities/animal.entity';
import type { IAnimalRepository, IPaginatedResult, IPaginationOptions } from '../../domain/repositories/animal.repository.interface';

export class GetAllAnimalsUseCase {
  constructor(
    @Inject('IAnimalRepository')
    private readonly animalRepository: IAnimalRepository,
  ) {}

  async execute(pagination?: IPaginationOptions): Promise<IPaginatedResult<Animal>> {
    return await this.animalRepository.findAll(pagination);
  }
}
