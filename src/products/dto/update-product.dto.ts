import { PartialType } from '@nestjs/mapped-types';
import { CreateProductDto } from './create-product.dto';

// PartialType membuat semua field dari CreateProductDto menjadi opsional,
// sekaligus tetap mewarisi aturan validasinya.
export class UpdateProductDto extends PartialType(CreateProductDto) {}
