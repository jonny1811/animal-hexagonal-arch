import { IAnimalRepository } from '../../../animals/domain/repositories/animal.repository.interface';
import { CreateAnimalUseCase } from './create-animal.use-case';
import {
  CreateAnimalDto,
  IAnimalFactory,
} from '../../../animals/domain/factories/animal.factory.interface';
import { AnimalType } from '../../../animals/domain/enums/animal-type.enum';
import { Dog } from '../../../animals/domain/entities/dog.entity';
import { AnimalId } from '../../../animals/domain/value-objects/animal-id.vo';
import { AnimalName } from '../../../animals/domain/value-objects/animal-name.vo';
import { Age } from '../../../animals/domain/value-objects/animal-age.vo';

describe('CreateAnimalUseCase', () => {
  let useCase: CreateAnimalUseCase;
  let mockRepository: jest.Mocked<IAnimalRepository>;
  let mockFactory: jest.Mocked<IAnimalFactory>;

  beforeEach(() => {
    mockRepository = {
      save: jest.fn(),
      findById: jest.fn(),
      findAll: jest.fn(),
      findByType: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    };

    mockFactory = {
      createAnimal: jest.fn(),
    };

    useCase = new CreateAnimalUseCase(mockRepository, mockFactory);
  });

  it('should create and save an animal', async () => {
    const dto: CreateAnimalDto = {
      type: AnimalType.DOG,
      name: 'Buddy',
      age: 3,
      breed: 'Golden Retriever',
    };

    const mockAnimal = new Dog(
      new AnimalId('test-id'),
      new AnimalName('Buddy'),
      new Age(3),
      'Golden Retriever',
    );

    mockFactory.createAnimal.mockReturnValue(mockAnimal);
    mockRepository.save.mockResolvedValue();

    const result = await useCase.execute(dto);

    expect(mockFactory.createAnimal).toHaveBeenCalledWith(dto);
    expect(mockRepository.save).toHaveBeenCalledWith(mockAnimal);
    expect(result).toBe(mockAnimal);
  });
});
