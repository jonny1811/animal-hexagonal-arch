import { IsNumber, IsOptional, IsString, Min, Max } from 'class-validator';

export class UpdateAnimalRequestDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(50)
  age?: number;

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
