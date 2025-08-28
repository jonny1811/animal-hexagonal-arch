import { IAnimalRepository } from '../../domain/repositories/animal.repository.interface';
import { Animal } from '../../domain/entities/animal.entity';
import { AnimalId } from '../../domain/value-objects/animal-id.vo';
import { AnimalName } from '../../domain/value-objects/animal-name.vo';
import { Age } from '../../domain/value-objects/animal-age.vo';
import { Dog } from '../../domain/entities/dog.entity';
import { Cat } from '../../domain/entities/cat.entity';
import { Cow } from '../../domain/entities/cow.entity';
import { UpdateAnimalRequestDto } from '../../presentation/dtos/update-animal.dto';
import { UpdateAnimalUseCase } from './update-animal.use-case';

jest.mock('../../domain/value-objects/animal-id.vo', () => {
  return {
    AnimalId: jest.fn().mockImplementation((id: string) => ({ value: id })),
  };
});

jest.mock('../../domain/value-objects/animal-name.vo', () => {
  return {
    AnimalName: jest
      .fn()
      .mockImplementation((name: string) => ({ value: name })),
  };
});

jest.mock('../../domain/value-objects/animal-age.vo', () => {
  return {
    Age: jest.fn().mockImplementation((age: number) => ({ value: age })),
  };
});

describe('UpdateAnimalUseCase', () => {
  let useCase: UpdateAnimalUseCase;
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
    useCase = new UpdateAnimalUseCase(mockAnimalRepository as any);
    jest.clearAllMocks();
  });

  it('should update an animal and return the updated entity', async () => {
    const mockAnimal = new Dog(
      new AnimalId(animalId),
      new AnimalName('OldName'),
      new Age(5),
      'Golden Retriever'
    );
    const updateDto: UpdateAnimalRequestDto = { name: 'NewName', age: 10 };

    mockAnimalRepository.findById.mockResolvedValue(mockAnimal);
    mockAnimalRepository.update.mockResolvedValue(undefined);

    const result = await useCase.execute(animalId, updateDto);

    expect((result as any).name.value).toBe(updateDto.name);
    expect((result as any).age.value).toBe(updateDto.age);

    expect(mockAnimalRepository.findById).toHaveBeenCalledWith(
      new AnimalId(animalId),
    );
    expect(mockAnimalRepository.update).toHaveBeenCalledWith(mockAnimal);
  });


  it('should update only the name if age is not provided', async () => {
    const mockAnimal = new Dog(
      new AnimalId(animalId),
      new AnimalName('OldName'),
      new Age(5),
      'Golden Retriever'
    );
    const updateDto: UpdateAnimalRequestDto = { name: 'NewName' };
    mockAnimalRepository.findById.mockResolvedValue(mockAnimal);
    mockAnimalRepository.update.mockResolvedValue(undefined);

    const result = await useCase.execute(animalId, updateDto);

    expect((result as any).name.value).toBe(updateDto.name);
    expect((result as any).age.value).toBe(5);
    expect(mockAnimalRepository.findById).toHaveBeenCalledWith(
      new AnimalId(animalId),
    );
    expect(mockAnimalRepository.update).toHaveBeenCalledWith(mockAnimal);
  });

  it('should update only the age if name is not provided', async () => {
    const mockAnimal = new Dog(
      new AnimalId(animalId),
      new AnimalName('OldName'),
      new Age(5),
      'Golden Retriever'
    );
    const updateDto: UpdateAnimalRequestDto = { age: 10 };
    mockAnimalRepository.findById.mockResolvedValue(mockAnimal);
    mockAnimalRepository.update.mockResolvedValue(undefined);

    const result = await useCase.execute(animalId, updateDto);

    expect((result as any).name.value).toBe('OldName');
    expect((result as any).age.value).toBe(updateDto.age);
    expect(mockAnimalRepository.findById).toHaveBeenCalledWith(
      new AnimalId(animalId),
    );
    expect(mockAnimalRepository.update).toHaveBeenCalledWith(mockAnimal);
  });

  it('should throw an error if the animal is not found', async () => {
    mockAnimalRepository.findById.mockResolvedValue(null);
    const updateDto: UpdateAnimalRequestDto = { name: 'NewName' };

    await expect(useCase.execute(animalId, updateDto)).rejects.toThrow(
      'Animal not found',
    );
    expect(mockAnimalRepository.findById).toHaveBeenCalledWith(
      new AnimalId(animalId),
    );
    expect(mockAnimalRepository.update).not.toHaveBeenCalled();
  });

  it("should update a Dog's breed if the animal is an instance of Dog", async () => {
    const mockDog = {
      id: new AnimalId(animalId),
      name: new AnimalName('Buddy'),
      age: new Age(3),
      updateBreed: jest.fn(),
      constructor: Dog,
    } as unknown as Dog;
    const updateDto: UpdateAnimalRequestDto = { breed: 'Golden Retriever' };

    mockAnimalRepository.findById.mockResolvedValue(mockDog);
    mockAnimalRepository.update.mockResolvedValue(undefined);

    await useCase.execute(animalId, updateDto);

    expect(mockAnimalRepository.update).toHaveBeenCalledWith(mockDog);
  });

  it("should update a Cat's color if the animal is an instance of Cat", async () => {
    const mockCat = {
      id: new AnimalId(animalId),
      name: new AnimalName('Whiskers'),
      age: new Age(2),
      updateColor: jest.fn(),
      constructor: Cat,
    } as unknown as Cat;
    const updateDto: UpdateAnimalRequestDto = { color: 'Tabby' };

    mockAnimalRepository.findById.mockResolvedValue(mockCat);
    mockAnimalRepository.update.mockResolvedValue(undefined);

    await useCase.execute(animalId, updateDto);

    expect(mockAnimalRepository.update).toHaveBeenCalledWith(mockCat);
  });

  it("should update a Cow's weight if the animal is an instance of Cow", async () => {
    const mockCow = {
      id: new AnimalId(animalId),
      name: new AnimalName('Bessie'),
      age: new Age(4),
      updateWeight: jest.fn(),
      constructor: Cow,
    } as unknown as Cow;
    const updateDto: UpdateAnimalRequestDto = { weight: 800 };

    mockAnimalRepository.findById.mockResolvedValue(mockCow);
    mockAnimalRepository.update.mockResolvedValue(undefined);

    await useCase.execute(animalId, updateDto);

    expect(mockAnimalRepository.update).toHaveBeenCalledWith(mockCow);
  });
});
