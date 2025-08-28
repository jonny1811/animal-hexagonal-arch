import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString, Min, Max } from 'class-validator';

export class UpdateAnimalRequestDto {
  @ApiProperty({})
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty({})
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(50)
  age?: number;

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
