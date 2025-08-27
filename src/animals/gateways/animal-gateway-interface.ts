import { Animal } from '../entities/animal.entity';

export interface AnimalGatewayInterface {
  create(animal: Animal): Promise<Animal>;
  findAll(): Promise<Animal[]>;
  findById(id: number): Promise<Animal>;
}
