import {
  Controller,
  Post,
  Get,
  Delete,
  Body,
  Param,
  Query,
  HttpException,
  HttpStatus,
  ValidationPipe
} from '@nestjs/common';
import { CreateAnimalUseCase } from '../../application/use-cases/create-animal.use-case';
import { DeleteAnimalUseCase } from '../../application/use-cases/delete-animal.use-case';
import { GetAllAnimalsUseCase } from '../../application/use-cases/get-all-animals.use-case';
import { GetAnimalUseCase } from '../../application/use-cases/get-animal.use-case';
import { GetAnimalsByTypeUseCase } from '../../application/use-cases/get-animals-by-type.use-case';
import { AnimalType } from '../../domain/enums/animal-type.enum';
import { CreateAnimalRequestDto } from '../dtos/create-animal.dto';

@Controller('animals')
export class AnimalsController {
  constructor(
    private readonly createAnimalUseCase: CreateAnimalUseCase,
    private readonly getAnimalUseCase: GetAnimalUseCase,
    private readonly getAllAnimalsUseCase: GetAllAnimalsUseCase,
    private readonly getAnimalsByTypeUseCase: GetAnimalsByTypeUseCase,
    private readonly deleteAnimalUseCase: DeleteAnimalUseCase
  ) {}

  @Post()
  async createAnimal(@Body(new ValidationPipe()) dto: CreateAnimalRequestDto) {
    try {
      const animal = await this.createAnimalUseCase.execute(dto);
      return {
        success: true,
        data: animal.toJSON(),
        message: 'Animal created successfully'
      };
    } catch (error) {
      throw new HttpException(
        {
          success: false,
          message: error.message || 'Failed to create animal'
        },
        HttpStatus.BAD_REQUEST
      );
    }
  }

  @Get()
  async getAnimals(@Query('type') type?: AnimalType) {
    try {
      const animals = type
        ? await this.getAnimalsByTypeUseCase.execute(type)
        : await this.getAllAnimalsUseCase.execute();

      return {
        success: true,
        data: animals.map(animal => animal.toJSON()),
        count: animals.length
      };
    } catch (error) {
      console.log(error);
      throw new HttpException(
        {
          success: false,
          message: error.message || 'Failed to get animals'
        },
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }

  @Get(':id')
  async getAnimal(@Param('id') id: string) {
    try {
      const animal = await this.getAnimalUseCase.execute(id);
      
      if (!animal) {
        throw new HttpException(
          {
            success: false,
            message: 'Animal not found'
          },
          HttpStatus.NOT_FOUND
        );
      }

      return {
        success: true,
        data: animal.toJSON()
      };
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      
      throw new HttpException(
        {
          success: false,
          message: error.message || 'Failed to get animal'
        },
        HttpStatus.BAD_REQUEST
      );
    }
  }

  @Delete(':id')
  async deleteAnimal(@Param('id') id: string) {
    try {
      await this.deleteAnimalUseCase.execute(id);
      
      return {
        success: true,
        message: 'Animal deleted successfully'
      };
    } catch (error) {
      throw new HttpException(
        {
          success: false,
          message: error.message || 'Failed to delete animal'
        },
        HttpStatus.NOT_FOUND
      );
    }
  }
}