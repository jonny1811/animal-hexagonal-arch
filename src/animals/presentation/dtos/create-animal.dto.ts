import { IsEnum, IsString, IsNumber, IsOptional, Min, Max } from 'class-validator';
import { AnimalType } from '../../domain/enums/animal-type.enum';
import { ApiProperty } from '@nestjs/swagger';

export class CreateAnimalRequestDto {
  @ApiProperty({})
  @IsEnum(AnimalType)
  type!: AnimalType;

  @ApiProperty({})
  @IsString()
  name!: string;

  @ApiProperty({})
  @IsNumber()
  @Min(0)
  @Max(50)
  age!: number;

  @ApiProperty({})
  @IsOptional()
  @IsString()
  breed?: string;

  @ApiProperty({})
  @IsOptional()
  @IsString()
  color?: string;

  @ApiProperty({})
  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(2000)
  weight?: number;
}
