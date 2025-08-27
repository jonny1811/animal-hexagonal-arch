import { Animal } from '../entities/animal.entity';

export class AnimalCreatedEvent {
  constructor(public animal: Animal) {}
}
