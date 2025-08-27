import { Injectable } from '@nestjs/common';
import { AnimalCreatedEvent } from '../events/animal-created.event';
import type { Queue } from 'bull';
import { OnEvent } from '@nestjs/event-emitter';
import { InjectQueue } from '@nestjs/bull';

@Injectable()
export class PublishAnimalCreatedListener {
  constructor(
    @InjectQueue('default')
    private queue: Queue,
  ) {}

  @OnEvent('animal.created')
  async handle(event: AnimalCreatedEvent) {
    await this.queue.add('animal.created', event);
  }
}
