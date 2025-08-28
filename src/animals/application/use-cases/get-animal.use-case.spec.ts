
import { IAnimalRepository } from '../../domain/repositories/animal.repository.interface';
import { AnimalId } from '../../domain/value-objects/animal-id.vo';
import { Dog } from '../../../animals/domain/entities/dog.entity';
import { AnimalName } from '../../../animals/domain/value-objects/animal-name.vo';
import { Age } from '../../../animals/domain/value-objects/animal-age.vo';
import { GetAnimalUseCase } from './get-animal.use-case';

jest.mock('../../domain/value-objects/animal-id.vo', () => {
  return {
    AnimalId: jest.fn().mockImplementation((id: string) => ({
      value: id,
      equals: (other: any) => other.value === id,
    })),
  };
});

describe('GetAnimalUseCase', () => {
  let useCase: GetAnimalUseCase;
  let mockAnimalRepository: jest.Mocked<IAnimalRepository>;

  const animalId = '123e4567-e89b-12d3-a456-426614174000';

  beforeEach(() => {
    mockAnimalRepository = {
      save: jest.fn(),
      findById: jest.fn(),
      findAll: jest.fn(),
      findByType: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    };

    useCase = new GetAnimalUseCase(mockAnimalRepository as any);

    jest.clearAllMocks();
  });

  it('should successfully retrieve an animal if it exists', async () => {
    const mockAnimal = new Dog(
      new AnimalId(animalId),
      new AnimalName('Buddy'),
      new Age(3),
      'Golden Retriever',
    );

    mockAnimalRepository.findById.mockResolvedValue(mockAnimal);
    const result = await useCase.execute(animalId);

    expect(mockAnimalRepository.findById).toHaveBeenCalled();
    expect(result).toEqual(mockAnimal);
  });


  it('should return null if the animal does not exist', async () => {
    mockAnimalRepository.findById.mockResolvedValue(null);
    const result = await useCase.execute(animalId);

    expect(mockAnimalRepository.findById).toHaveBeenCalled();
    expect(result).toBeNull();
  });
});
