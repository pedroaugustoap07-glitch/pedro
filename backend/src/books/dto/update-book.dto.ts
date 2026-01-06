// src/books/dto/update-book.dto.ts
import { IsString, IsNotEmpty, IsNumber, Min, IsOptional } from 'class-validator';

export class UpdateBookDto {
  @IsString()
  @IsNotEmpty()
  @IsOptional()  // Pode ser opcional
  title?: string;

  @IsString()
  @IsNotEmpty()
  @IsOptional()
  author?: string;

  @IsNumber()
  @Min(0)
  @IsOptional()
  year?: number;
}
