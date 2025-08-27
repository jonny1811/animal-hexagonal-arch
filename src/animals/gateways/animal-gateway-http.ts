import { HttpService } from '@nestjs/axios';
import { Animal } from '../entities/animal.entity';
import { AnimalGatewayInterface } from './animal-gateway-interface';
import { Inject, Injectable } from '@nestjs/common';
import { lastValueFrom } from 'rxjs';

@Injectable()
export class AnimalGatewayHttp implements AnimalGatewayInterface {
  constructor(
    @Inject(HttpService)
    private httpService: HttpService,
  ) {}

  async create(animal: Animal): Promise<Animal> {
    await lastValueFrom(
      this.httpService.post('animals', {
        name: animal.name,
      }),
    );
    return animal;
  }

  async findAll(): Promise<Animal[]> {
    const { data } = await lastValueFrom(this.httpService.get('animals'));
    return data.map((d) => new Animal(d.name, d.id));
  }

  async findById(id: number): Promise<Animal> {
    const { data } = await lastValueFrom(this.httpService.get(`animals/${id}`));
    return new Animal(data.name, data.id);
  }
}
