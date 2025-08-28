
import { Inject, Logger } from '@nestjs/common';
import { Animal } from '../../domain/entities/animal.entity';
import type { CreateAnimalDto, IAnimalFactory } from '../../domain/factories/animal.factory.interface';
import type { IAnimalRepository } from '../../domain/repositories/animal.repository.interface';

export class CreateAnimalUseCase {
  private readonly logger = new Logger(CreateAnimalUseCase.name);

  constructor(
    @Inject('IAnimalRepository')
    private readonly animalRepository: IAnimalRepository,
    @Inject('IAnimalFactory')
    private readonly animalFactory: IAnimalFactory,
  ) {}

  async execute(dto: CreateAnimalDto): Promise<Animal> {
    this.logger.log('Created Animal...');
    const animal = this.animalFactory.createAnimal(dto);
    await this.animalRepository.save(animal);
    return animal;
  }
}
