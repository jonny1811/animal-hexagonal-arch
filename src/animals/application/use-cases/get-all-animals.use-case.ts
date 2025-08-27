import { Inject } from '@nestjs/common';
import { Animal } from '../../domain/entities/animal.entity';
import type { IAnimalRepository } from '../../domain/repositories/animal.repository.interface';

export class GetAllAnimalsUseCase {
  constructor(
    @Inject('IAnimalRepository')
    private readonly animalRepository: IAnimalRepository,
  ) {}

  async execute(): Promise<Animal[]> {
    return await this.animalRepository.findAll();
  }
}
