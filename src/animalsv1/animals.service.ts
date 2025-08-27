import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { CreateAnimalDto } from './dto/create-animal.dto';
import { UpdateAnimalDto } from './dto/update-animal.dto';
import type { AnimalGatewayInterface } from './gateways/animal-gateway-interface';
import { Animal } from './entities/animal.entity';
import EventEmitter from 'events';
import { AnimalCreatedEvent } from './events/animal-created.event';

@Injectable()
export class AnimalsService {
  constructor(
    @Inject('AnimalPersistenceGateway')
    private animalPersistenceGateway: AnimalGatewayInterface,
    @Inject('EventEmitter')
    private eventEmitter: EventEmitter,
  ) {}

  async create(createAnimalDto: CreateAnimalDto) {
    const animal = new Animal(createAnimalDto.name);
    await this.animalPersistenceGateway.create(animal);
    this.eventEmitter.emit('animal.created', new AnimalCreatedEvent(animal));
    return animal;
  }

  async findAll() {
    return await this.animalPersistenceGateway.findAll();
  }

  async findOne(id: number) {
    const animal = await this.animalPersistenceGateway.findById(id);
    if (!animal) {
      throw new NotFoundException('Animal not found');
    }
    return animal;
  }

  update(id: number, updateAnimalDto: UpdateAnimalDto) {
    return `This action updates a #${id} animal`;
  }

  remove(id: number) {
    return `This action removes a #${id} animal`;
  }
}
