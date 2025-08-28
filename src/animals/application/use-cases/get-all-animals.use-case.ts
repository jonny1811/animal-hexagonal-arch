import { Inject, Logger } from '@nestjs/common';
import { Animal } from '../../domain/entities/animal.entity';
import type { IAnimalRepository, IPaginatedResult, IPaginationOptions } from '../../domain/repositories/animal.repository.interface';

export class GetAllAnimalsUseCase {
  private readonly logger = new Logger(GetAllAnimalsUseCase.name);

  constructor(
    @Inject('IAnimalRepository')
    private readonly animalRepository: IAnimalRepository,
  ) {}

  async execute(pagination?: IPaginationOptions): Promise<IPaginatedResult<Animal>> {
    this.logger.log('FindAll animals...');
    return await this.animalRepository.findAll(pagination);
  }
}
