import {
  IsString,
  IsNumber,
  IsOptional,
  IsBoolean,
  Min,
  MinLength,
} from 'class-validator';

export class CreateProductDto {
  @IsString({ message: 'name harus berupa string' })
  @MinLength(1, { message: 'name tidak boleh kosong' })
  name: string;

  @IsNumber({}, { message: 'price harus berupa angka' })
  @Min(0, { message: 'price tidak boleh kurang dari 0' })
  price: number;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  category?: string;

  @IsOptional()
  @IsNumber({}, { message: 'stock harus berupa angka' })
  @Min(0, { message: 'stock tidak boleh kurang dari 0' })
  stock?: number;

  @IsOptional()
  @IsBoolean({ message: 'isAvailable harus berupa boolean' })
  isAvailable?: boolean;
}
