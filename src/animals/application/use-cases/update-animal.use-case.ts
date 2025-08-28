import { Inject, Logger } from '@nestjs/common';
import { UpdateAnimalDto } from '../../../animals/domain/factories/animal.factory.interface';
import { Animal } from '../../../animals/domain/entities/animal.entity';
import { Cat } from '../../../animals/domain/entities/cat.entity';
import { Cow } from '../../../animals/domain/entities/cow.entity';
import { Dog } from '../../../animals/domain/entities/dog.entity';
import type { IAnimalRepository } from '../../../animals/domain/repositories/animal.repository.interface';
import { Age } from '../../../animals/domain/value-objects/animal-age.vo';
import { AnimalId } from '../../../animals/domain/value-objects/animal-id.vo';
import { AnimalName } from '../../../animals/domain/value-objects/animal-name.vo';

export class UpdateAnimalUseCase {
  private readonly logger = new Logger(UpdateAnimalUseCase.name);

  constructor(
    @Inject('IAnimalRepository')
    private readonly animalRepository: IAnimalRepository,
  ) {}

  async execute(id: string, dto: UpdateAnimalDto): Promise<Animal> {
    const animalId = new AnimalId(id);
    const animal = await this.animalRepository.findById(animalId);

    if (!animal) {
      this.logger.error('Animal not found');
      throw new Error('Animal not found');
    }

    if (dto.name) {
      (animal as any).name = new AnimalName(dto.name);
    }

    if (dto.age !== undefined) {
      (animal as any).age = new Age(dto.age);
    }

    if (animal instanceof Dog && dto.breed) {
      animal.updateBreed(dto.breed);
    }

    if (animal instanceof Cat && dto.color) {
      animal.updateColor(dto.color);
    }

    if (animal instanceof Cow && dto.weight !== undefined) {
      animal.updateWeight(dto.weight);
    }

    await this.animalRepository.update(animal);
    this.logger.log('Update successfully an animal');
    return animal;
  }
}
