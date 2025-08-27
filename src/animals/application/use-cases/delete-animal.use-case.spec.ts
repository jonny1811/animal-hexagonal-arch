import { DeleteAnimalUseCase } from './delete-animal.use-case';
import { IAnimalRepository } from '../../../animals/domain/repositories/animal.repository.interface';
import { AnimalId } from '../../../animals/domain/value-objects/animal-id.vo';
import { Dog } from '../../../animals/domain/entities/dog.entity';
import { AnimalName } from '../../../animals/domain/value-objects/animal-name.vo';
import { Age } from '../../../animals/domain/value-objects/animal-age.vo';

jest.mock('../../domain/value-objects/animal-id.vo', () => {
  return {
    AnimalId: jest.fn().mockImplementation((id: string) => ({
      value: id,
      equals: (other: any) => other.value === id,
    })),
  };
});

describe('DeleteAnimalUseCase', () => {
  let useCase: DeleteAnimalUseCase;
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

    useCase = new DeleteAnimalUseCase(mockAnimalRepository);

    jest.clearAllMocks();
  });

  it('should successfully delete an animal if it exists', async () => {
    const mockAnimal = new Dog(
      new AnimalId('test-id'),
      new AnimalName('Buddy'),
      new Age(3),
      'Golden Retriever',
    );

    mockAnimalRepository.findById.mockResolvedValue(mockAnimal);
    mockAnimalRepository.delete.mockResolvedValue(undefined);
    await useCase.execute(animalId);

    expect(mockAnimalRepository.findById).toHaveBeenCalled();
    expect(mockAnimalRepository.delete).toHaveBeenCalled();
  });

  it('should throw an error if the animal does not exist', async () => {
    mockAnimalRepository.findById.mockResolvedValue(null);

    let thrownError: Error | null = null;
    try {
      await useCase.execute(animalId);
    } catch (error) {
      thrownError = error as Error;
    }

    expect(mockAnimalRepository.findById).toHaveBeenCalled();
    expect(mockAnimalRepository.delete).not.toHaveBeenCalled();
    expect(thrownError).toBeInstanceOf(Error);
    expect(thrownError?.message).toBe('Animal not found');
  });
});
