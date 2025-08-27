import { Module } from '@nestjs/common';
import { AnimalsController } from './presentation/controllers/animal.controller';
import { CreateAnimalUseCase } from './application/use-cases/create-animal.use-case';
import { GetAnimalUseCase } from './application/use-cases/get-animal.use-case';
import { GetAllAnimalsUseCase } from './application/use-cases/get-all-animals.use-case';
import { GetAnimalsByTypeUseCase } from './application/use-cases/get-animals-by-type.use-case';
import { DeleteAnimalUseCase } from './application/use-cases/delete-animal.use-case';
import { InMemoryAnimalRepository } from './infrastructure/repositories/in-memory-animal.repository';
import { AnimalFactory } from './infrastructure/factories/animal.factory';
import { UpdateAnimalUseCase } from './application/use-cases/update-animal.use-case';

@Module({
  controllers: [AnimalsController],
  providers: [
    CreateAnimalUseCase,
    GetAnimalUseCase,
    GetAllAnimalsUseCase,
    GetAnimalsByTypeUseCase,
    UpdateAnimalUseCase,
    DeleteAnimalUseCase,
    {
      provide: 'IAnimalRepository',
      useClass: InMemoryAnimalRepository,
    },
    {
      provide: 'IAnimalFactory',
      useClass: AnimalFactory,
    },
  ],
})
export class AnimalsModule {}
