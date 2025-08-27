import { Test, TestingModule } from '@nestjs/testing';
import { AnimalsService } from './animals.service';
import { AnimalGatewayInMemory } from './gateways/animal-gateway-in-memory';
import { of } from 'rxjs';

describe('AnimalsService', () => {
  let service: AnimalsService;
  let animalPersistenceGateway: AnimalGatewayInMemory;
  let animalIntegrationGateway: AnimalGatewayInMemory;

  beforeEach(() => {
    animalPersistenceGateway = new AnimalGatewayInMemory();
    animalIntegrationGateway = new AnimalGatewayInMemory();
    service = new AnimalsService(
      animalPersistenceGateway,
      animalIntegrationGateway,
    );
  });

  it('Debe crear una animal', async () => {
    const animal = await service.create({ name: 'animal' });
    expect(animalPersistenceGateway.items).toEqual([animal]);
    expect(animalIntegrationGateway.items).toEqual([animal]);
  });
  // let service: AnimalsService;

  // beforeEach(async () => {
  //   const module: TestingModule = await Test.createTestingModule({
  //     providers: [AnimalsService],
  //   }).compile();

  //   service = module.get<AnimalsService>(AnimalsService);
  // });

  // it('should be defined', () => {
  //   expect(service).toBeDefined();
  // });
});
