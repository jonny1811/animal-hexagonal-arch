import { Processor, Process, OnQueueFailed } from '@nestjs/bull';
import { Inject } from '@nestjs/common';
import type { Job } from 'bull';
import type { AnimalGatewayInterface } from '../gateways/animal-gateway-interface';
import { AnimalCreatedEvent } from '../events/animal-created.event';

@Processor()
export class CreateAnimalInCrmJob {
    constructor(
        @Inject('AnimalIntegrationGateway')
        private animalIntegrationGateway: AnimalGatewayInterface,
    ) {}

    @Process('animal.created')
    async handle(job: Job<AnimalCreatedEvent>) {
        console.log('job process');
        console.log(job.data);
        const event = job.data;
        await this.animalIntegrationGateway.create(event.animal);
    }

    @OnQueueFailed({ name: 'animal.created' })
    handleError(error: Error) {
        console.log('CreatedAnimalInCrmJob', error);
    }
}