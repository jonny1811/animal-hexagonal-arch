import { AnimalType } from '../enums/animal-type.enum';
import { Age } from '../value-objects/animal-age.vo';
import { AnimalId } from '../value-objects/animal-id.vo';
import { AnimalName } from '../value-objects/animal-name.vo';
import { Cat } from './cat.entity';

describe('Cat Entity', () => {
  it('should create a cat with valid data', () => {
    const id = new AnimalId('test-id');
    const name = new AnimalName('Missy');
    const age = new Age(5);
    const color = 'Yellow';

    const cat = new Cat(id, name, age, color);

    expect(cat.getName().getValue()).toBe('Missy');
    expect(cat.getAge().getValue()).toBe(5);
    expect(cat.getColor()).toBe('Yellow');
    expect(cat.makeSound()).toBe('Meow!');
    expect(cat.getType()).toBe(AnimalType.CAT);
  });

  it('should throw error when color is empty', () => {
    const id = new AnimalId('test-id');
    const name = new AnimalName('Missy');
    const age = new Age(5);

    expect(() => {
      new Cat(id, name, age, '');
    }).toThrow('Cat color cannot be empty');
  });
});
