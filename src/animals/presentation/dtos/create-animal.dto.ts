import { IsEnum, IsString, IsNumber, IsOptional, Min, Max } from 'class-validator';
import { AnimalType } from '../../domain/enums/animal-type.enum';

export class CreateAnimalRequestDto {
  @IsEnum(AnimalType)
  type!: AnimalType;

  @IsString()
  @IsString()
  name!: string;

  @IsNumber()
  @Min(0)
  @Max(50)
  age!: number;

  @IsOptional()
  @IsString()
  breed?: string;

  @IsOptional()
  @IsString()
  color?: string;

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(2000)
  weight?: number;
}