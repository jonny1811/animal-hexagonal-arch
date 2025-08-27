import {
  IAnimalRepository,
  IPaginatedResult,
} from '../../domain/repositories/animal.repository.interface';
import { Animal } from '../../domain/entities/animal.entity';
import { GetAllAnimalsUseCase } from './get-all-animals.use-case';
import { AnimalId } from '../../../animals/domain/value-objects/animal-id.vo';
import { AnimalName } from '../../../animals/domain/value-objects/animal-name.vo';
import { Age } from '../../../animals/domain/value-objects/animal-age.vo';
import { Dog } from '../../../animals/domain/entities/dog.entity';
import { Cat } from '../../../animals/domain/entities/cat.entity';

describe('GetAllAnimalsUseCase', () => {
  let useCase: GetAllAnimalsUseCase;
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

    useCase = new GetAllAnimalsUseCase(mockAnimalRepository as any);

    jest.clearAllMocks();
  });

  it('should successfully retrieve all animals with pagination', async () => {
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
      currentPage: 1,
      hasNextPage: false,
      hasPreviousPage: false,
      totalItems: 2,
      totalPages: 1,
    };

    const paginationOptions = { page: 1, limit: 10 };
    mockAnimalRepository.findAll.mockResolvedValue(mockResult);
    const result = await useCase.execute(paginationOptions);

    expect(mockAnimalRepository.findAll).toHaveBeenCalledWith(
      paginationOptions,
    );
    expect(result).toEqual(mockResult);
  });

  it('should successfully retrieve all animals with no pagination options provided', async () => {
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
      currentPage: 1,
      hasNextPage: false,
      hasPreviousPage: false,
      totalItems: 2,
      totalPages: 1,
    };

    mockAnimalRepository.findAll.mockResolvedValue(mockResult);
    const result = await useCase.execute();

    expect(mockAnimalRepository.findAll).toHaveBeenCalledWith(undefined);
    expect(result).toEqual(mockResult);
  });
});
