import {
  Controller,
  Post,
  Get,
  Put,
  Delete,
  Body,
  Param,
  Query,
  HttpException,
  HttpStatus,
  ValidationPipe,
} from '@nestjs/common';
import { UpdateAnimalRequestDto } from '../dtos/update-animal.dto';
import { PaginationDto } from '../dtos/pagination.dto';
import { CreateAnimalRequestDto } from '../dtos/create-animal.dto';
import { AnimalType } from '../../../animals/domain/enums/animal-type.enum';
import { CreateAnimalUseCase } from '../../../animals/application/use-cases/create-animal.use-case';
import { GetAnimalUseCase } from '../../../animals/application/use-cases/get-animal.use-case';
import { GetAllAnimalsUseCase } from '../../../animals/application/use-cases/get-all-animals.use-case';
import { GetAnimalsByTypeUseCase } from '../../../animals/application/use-cases/get-animals-by-type.use-case';
import { UpdateAnimalUseCase } from '../../../animals/application/use-cases/update-animal.use-case';
import { DeleteAnimalUseCase } from '../../../animals/application/use-cases/delete-animal.use-case';

@Controller('animals')
export class AnimalsController {
  constructor(
    private readonly createAnimalUseCase: CreateAnimalUseCase,
    private readonly getAnimalUseCase: GetAnimalUseCase,
    private readonly getAllAnimalsUseCase: GetAllAnimalsUseCase,
    private readonly getAnimalsByTypeUseCase: GetAnimalsByTypeUseCase,
    private readonly updateAnimalUseCase: UpdateAnimalUseCase,
    private readonly deleteAnimalUseCase: DeleteAnimalUseCase,
  ) {}

  @Post()
  async createAnimal(@Body(new ValidationPipe()) dto: CreateAnimalRequestDto) {
    try {
      const animal = await this.createAnimalUseCase.execute(dto);
      return {
        success: true,
        data: animal.toJSON(),
        message: 'Animal created successfully',
      };
    } catch (error) {
      throw new HttpException(
        {
          success: false,
          message: error.message || 'Failed to create animal',
        },
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  @Get()
  async getAnimals(
    @Query('type') type?: AnimalType,
    @Query(new ValidationPipe({ transform: true })) pagination?: PaginationDto,
  ) {
    try {
      const paginationOptions = pagination
        ? {
            page: pagination.page,
            limit: pagination.limit,
          }
        : undefined;

      const result = type
        ? await this.getAnimalsByTypeUseCase.execute(type, paginationOptions)
        : await this.getAllAnimalsUseCase.execute(paginationOptions);

      return {
        success: true,
        data: result.items.map((animal) => animal.toJSON()),
        pagination: {
          totalItems: result.totalItems,
          totalPages: result.totalPages,
          currentPage: result.currentPage,
          hasNextPage: result.hasNextPage,
          hasPreviousPage: result.hasPreviousPage,
        },
      };
    } catch (error) {
      throw new HttpException(
        {
          success: false,
          message: error.message || 'Failed to get animals',
        },
        HttpStatus.INTERNAL_SERVER_ERROR,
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
            message: 'Animal not found',
          },
          HttpStatus.NOT_FOUND,
        );
      }

      const animalData = animal.toJSON();

      // Incluir información completa: sonido, atributos y tipo
      const response = {
        success: true,
        data: {
          ...animalData,
          sound: animal.emitSound(),
          attributes: animal.getAttributes(),
          type: animal.getType(),
        },
      };

      return response;
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }

      throw new HttpException(
        {
          success: false,
          message: error.message || 'Failed to get animal',
        },
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  @Put(':id')
  async updateAnimal(
    @Param('id') id: string,
    @Body(new ValidationPipe()) dto: UpdateAnimalRequestDto,
  ) {
    try {
      const animal = await this.updateAnimalUseCase.execute(id, dto);

      return {
        success: true,
        data: animal.toJSON(),
        message: 'Animal updated successfully',
      };
    } catch (error) {
      const statusCode =
        error.message === 'Animal not found'
          ? HttpStatus.NOT_FOUND
          : HttpStatus.BAD_REQUEST;

      throw new HttpException(
        {
          success: false,
          message: error.message || 'Failed to update animal',
        },
        statusCode,
      );
    }
  }

  @Delete(':id')
  async deleteAnimal(@Param('id') id: string) {
    try {
      await this.deleteAnimalUseCase.execute(id);

      return {
        success: true,
        message: 'Animal deleted successfully',
      };
    } catch (error) {
      throw new HttpException(
        {
          success: false,
          message: error.message || 'Failed to delete animal',
        },
        HttpStatus.NOT_FOUND,
      );
    }
  }
}
