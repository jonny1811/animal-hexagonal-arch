import { Animal } from '../entities/animal.entity';
import { AnimalType } from '../enums/animal-type.enum';

export interface CreateAnimalDto {
  type: AnimalType;
  name: string;
  age: number;
  breed?: string;
  color?: string;
  weight?: number;
}

export interface UpdateAnimalDto {
  name?: string;
  age?: number;
  breed?: string;
  color?: string;
  weight?: number;
}

export interface IAnimalFactory {
  createAnimal(dto: CreateAnimalDto): Animal;
}
