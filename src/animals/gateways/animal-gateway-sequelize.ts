import { InjectModel } from '@nestjs/sequelize';
import { Animal } from '../entities/animal.entity';
import { AnimalModel } from '../entities/animal.model';
import { AnimalGatewayInterface } from './animal-gateway-interface';
import { Injectable } from '@nestjs/common';

@Injectable()
export class AnimalGatewaySequelize implements AnimalGatewayInterface {
  constructor(
    @InjectModel(AnimalModel)
    private animalModel: typeof AnimalModel,
  ) {}

  async create(animal: Animal): Promise<Animal> {
    const newAnimal = await this.animalModel.create(animal);
    animal.id = newAnimal.id;
    return animal;
  }

  async findAll(): Promise<Animal[]> {
    const animalsModels = await this.animalModel.findAll();
    return animalsModels.map(
      (animalModel) => new Animal(animalModel.dataValues.name, animalModel.id),
    );
  }

  async findById(id: number): Promise<Animal> {
    const animalModel = await this.animalModel.findByPk(id);
    if (!animalModel) {
      throw new Error('Animal not found');
    }
    return new Animal(animalModel.name, animalModel.id);
  }
}
