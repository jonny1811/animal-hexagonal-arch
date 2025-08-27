import { Inject, Injectable } from '@nestjs/common';
import { AnimalCreatedEvent } from '../events/animal-created.event';
import type { AnimalGatewayInterface } from '../gateways/animal-gateway-interface';
import { OnEvent } from '@nestjs/event-emitter';

@Injectable()
export class CreateAnimalInCrmListener {
  constructor(
    @Inject('AnimalIntegrationGateway')
    private animalIntegrationGateway: AnimalGatewayInterface,
  ) {}

  @OnEvent('animal.created')
  async handle(event: AnimalCreatedEvent) {
    this.animalIntegrationGateway.create(event.animal);
  }
}
