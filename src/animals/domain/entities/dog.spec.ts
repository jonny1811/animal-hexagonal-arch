import { AnimalType } from '../enums/animal-type.enum';
import { Age } from '../value-objects/animal-age.vo';
import { AnimalId } from '../value-objects/animal-id.vo';
import { AnimalName } from '../value-objects/animal-name.vo';
import { Dog } from './dog.entity';

describe('Dog Entity', () => {
  it('should create a dog with valid data', () => {
    const id = new AnimalId('test-id');
    const name = new AnimalName('Buddy');
    const age = new Age(3);
    const breed = 'Golden Retriever';

    const dog = new Dog(id, name, age, breed);

    expect(dog.getName().getValue()).toBe('Buddy');
    expect(dog.getAge().getValue()).toBe(3);
    expect(dog.getBreed()).toBe('Golden Retriever');
    expect(dog.makeSound()).toBe('Woof!');
    expect(dog.getType()).toBe(AnimalType.DOG);
  });

  it('should throw error when breed is empty', () => {
    const id = new AnimalId('test-id');
    const name = new AnimalName('Buddy');
    const age = new Age(3);

    expect(() => {
      new Dog(id, name, age, '');
    }).toThrow('Dog breed cannot be empty');
  });
});
