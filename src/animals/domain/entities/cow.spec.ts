import { AnimalType } from '../enums/animal-type.enum';
import { Age } from '../value-objects/animal-age.vo';
import { AnimalId } from '../value-objects/animal-id.vo';
import { AnimalName } from '../value-objects/animal-name.vo';
import { Cow } from './cow.entity';

describe('Cow Entity', () => {
  it('should create a cow with valid data', () => {
    const id = new AnimalId('test-id');
    const name = new AnimalName('Lila');
    const age = new Age(8);
    const weight = 380;

    const cow = new Cow(id, name, age, weight);

    expect(cow.getName().getValue()).toBe('Lila');
    expect(cow.getAge().getValue()).toBe(8);
    expect(cow.getWeight()).toBe(380);
    expect(cow.makeSound()).toBe('Moo!');
    expect(cow.getType()).toBe(AnimalType.COW);
  });

  it('should throw error when weight is less to 1', () => {
    const id = new AnimalId('test-id');
    const name = new AnimalName('Lila');
    const age = new Age(8);

    expect(() => {
      new Cow(id, name, age, 0);
    }).toThrow('Cow weight must be between 1 and 2000 kg');
  });

  it('should throw error when weight exceeds 2000 kg', () => {
    const id = new AnimalId('test-id');
    const name = new AnimalName('Lila');
    const age = new Age(8);

    expect(() => {
      new Cow(id, name, age, 2035);
    }).toThrow('Cow weight must be between 1 and 2000 kg');
  });
});
