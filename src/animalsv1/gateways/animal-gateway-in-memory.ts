import { Animal } from '../entities/animal.entity';
import { AnimalGatewayInterface } from './animal-gateway-interface';

export class AnimalGatewayInMemory implements AnimalGatewayInterface {
  items: Animal[] = [];

  async create(animal: Animal): Promise<Animal> {
    animal.id = this.items.length + 1;
    this.items.push(animal);
    return animal;
  }

  async findAll(): Promise<Animal[]> {
    return this.items;
  }

  async findById(id: number): Promise<Animal> {
    const animal = this.items.find((item) => item.id === id);
    if (!animal) {
      throw new Error('Animal not found');
    }
    return animal;
  }
}
