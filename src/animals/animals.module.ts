import { Module } from '@nestjs/common';
import { AnimalsService } from './animals.service';
import { AnimalsController } from './animals.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { AnimalModel } from './entities/animal.model';
import { HttpModule } from '@nestjs/axios';
import { AnimalGatewaySequelize } from './gateways/animal-gateway-sequelize';
import { AnimalGatewayHttp } from './gateways/animal-gateway-http';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { BullModule } from '@nestjs/bull';
import { CreateAnimalInCrmJob } from './jobs/create-animal-in-crm.job';
import { PublishAnimalCreatedListener } from './listeners/publish-animal-created.listener';

@Module({
  imports: [
    SequelizeModule.forFeature([AnimalModel]),
    HttpModule.register({
      baseURL: 'http://localhost:8000',
    }),
    BullModule.registerQueue({
      name: 'default',
      defaultJobOptions: { attempts: 1 },
    }),
  ],
  controllers: [AnimalsController],
  providers: [
    AnimalsService,
    AnimalGatewaySequelize,
    AnimalGatewayHttp,
    // CreateAnimalInCrmListener,
    PublishAnimalCreatedListener,
    CreateAnimalInCrmJob,
    {
      provide: 'AnimalPersistenceGateway',
      useExisting: AnimalGatewaySequelize,
    },
    {
      provide: 'AnimalIntegrationGateway',
      useExisting: AnimalGatewayHttp,
    },
    {
      provide: 'EventEmitter',
      useExisting: EventEmitter2,
    }
  ],
})
export class AnimalsModule {}
