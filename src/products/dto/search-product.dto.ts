import { IsNotEmpty, IsString } from 'class-validator';

export class SearchProductDto {
  @IsString()
  @IsNotEmpty({ message: 'Query pencarian (q) tidak boleh kosong' })
  q: string;
}
