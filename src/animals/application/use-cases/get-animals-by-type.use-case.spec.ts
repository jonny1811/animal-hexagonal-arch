import { AnimalType } from '../../../animals/domain/enums/animal-type.enum';
import { Animal } from '../../domain/entities/animal.entity';
import {
  IAnimalRepository,
  IPaginatedResult,
  IPaginationOptions,
} from '../../domain/repositories/animal.repository.interface';
import { GetAnimalsByTypeUseCase } from './get-animals-by-type.use-case';
import { Dog } from '../../../animals/domain/entities/dog.entity';
import { AnimalId } from '../../../animals/domain/value-objects/animal-id.vo';
import { AnimalName } from '../../../animals/domain/value-objects/animal-name.vo';
import { Age } from '../../../animals/domain/value-objects/animal-age.vo';
import { Cat } from '../../../animals/domain/entities/cat.entity';

describe('GetAnimalsByTypeUseCase', () => {
  let useCase: GetAnimalsByTypeUseCase;
  let mockAnimalRepository: jest.Mocked<IAnimalRepository>;

  beforeEach(() => {
    mockAnimalRepository = {
      save: jest.fn(),
      findById: jest.fn(),
      findAll: jest.fn(),
      findByType: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    };

    useCase = new GetAnimalsByTypeUseCase(mockAnimalRepository as any);

    jest.clearAllMocks();
  });

  it('should successfully retrieve animals by type with pagination', async () => {
    const animalType: AnimalType = AnimalType.DOG;
    const paginationOptions: IPaginationOptions = { page: 1, limit: 10 };
    const mockAnimals: Animal[] = [
      new Dog(
        new AnimalId('test-id'),
        new AnimalName('Buddy'),
        new Age(3),
        'Golden Retriever',
      ),
      new Cat(
        new AnimalId('test-id'),
        new AnimalName('Missy'),
        new Age(5),
        'Yellow',
      ),
    ];
    const mockResult: IPaginatedResult<Animal> = {
      items: mockAnimals,
      totalItems: 10,
      totalPages: 2,
      currentPage: 1,
      hasNextPage: false,
      hasPreviousPage: false,
    };

    mockAnimalRepository.findByType.mockResolvedValue(mockResult);
    const result = await useCase.execute(animalType, paginationOptions);

    expect(mockAnimalRepository.findByType).toHaveBeenCalledWith(
      animalType,
      paginationOptions,
    );
    expect(result).toEqual(mockResult);
  });

  it('should successfully retrieve animals by type with no pagination options provided', async () => {
    const animalType: AnimalType = AnimalType.DOG;
    const mockAnimals: Animal[] = [
      new Dog(
        new AnimalId('test-id'),
        new AnimalName('Buddy'),
        new Age(3),
        'Golden Retriever',
      ),
      new Cat(
        new AnimalId('test-id'),
        new AnimalName('Missy'),
        new Age(5),
        'Yellow',
      ),
    ];
    const mockResult: IPaginatedResult<Animal> = {
      items: mockAnimals,
      totalItems: 2,
      totalPages: 1,
      currentPage: 1,
      hasNextPage: false,
      hasPreviousPage: false,
    };

    mockAnimalRepository.findByType.mockResolvedValue(mockResult);
    const result = await useCase.execute(animalType);

    expect(mockAnimalRepository.findByType).toHaveBeenCalledWith(
      animalType,
      undefined,
    );
    expect(result).toEqual(mockResult);
  });

  it('should return an empty result if no animals are found for the given type', async () => {
    const animalType: AnimalType = AnimalType.CAT;
    const mockResult: IPaginatedResult<Animal> = {
      items: [],
      totalItems: 0,
      totalPages: 10,
      currentPage: 1,
      hasNextPage: false,
      hasPreviousPage: false,
    };

    mockAnimalRepository.findByType.mockResolvedValue(mockResult);
    const result = await useCase.execute(animalType);

    expect(mockAnimalRepository.findByType).toHaveBeenCalledWith(
      animalType,
      undefined,
    );

    expect(result.items).toEqual([]);
    expect(result.totalItems).toBe(0);
  });
});
