import { AnimalsService } from './animals.service';
import { AnimalGatewayInMemory } from './gateways/animal-gateway-in-memory';
import { AnimalCreatedEvent } from './events/animal-created.event';

describe('AnimalsService', () => {
  let service: AnimalsService;
  let animalPersistenceGateway: AnimalGatewayInMemory;
  let animalIntegrationGateway: AnimalGatewayInMemory;
  const eventEmitterMock = {
    emit: jest.fn(),
  };

  beforeEach(() => {
    animalPersistenceGateway = new AnimalGatewayInMemory();
    animalIntegrationGateway = new AnimalGatewayInMemory();
    service = new AnimalsService(
      animalPersistenceGateway,
      eventEmitterMock as any,
    );
  });

  it('Debe crear una animal', async () => {
    const animal = await service.create({ name: 'animal' });
    expect(animalPersistenceGateway.items).toEqual([animal]);
    expect(eventEmitterMock.emit).toHaveBeenCalledWith(
      'animal.created', 
      new AnimalCreatedEvent(animal),
    );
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
