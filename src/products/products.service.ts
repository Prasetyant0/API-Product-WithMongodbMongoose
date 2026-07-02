import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, isValidObjectId } from 'mongoose';
import { Product, ProductDocument } from './schemas/product.schema';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(Product.name) private readonly productModel: Model<ProductDocument>,
  ) {}

  /**
   * Memastikan format ID valid sebelum query ke MongoDB.
   * Mencegah error 500 jika client mengirim ID yang salah format.
   */
  private validateObjectId(id: string): void {
    if (!isValidObjectId(id)) {
      throw new BadRequestException(`ID "${id}" bukan format ObjectId yang valid`);
    }
  }

  async create(createProductDto: CreateProductDto): Promise<Product> {
    const createdProduct = new this.productModel(createProductDto);
    return createdProduct.save();
  }

  async findAll(): Promise<Product[]> {
    return this.productModel.find().sort({ createdAt: -1 }).exec();
  }

  async findOne(id: string): Promise<Product> {
    this.validateObjectId(id);

    const product = await this.productModel.findById(id).exec();
    if (!product) {
      throw new NotFoundException(`Product dengan ID ${id} tidak ditemukan`);
    }
    return product;
  }

  async update(id: string, updateProductDto: UpdateProductDto): Promise<Product> {
    this.validateObjectId(id);

    const updatedProduct = await this.productModel
      .findByIdAndUpdate(id, updateProductDto, {
        new: true, // kembalikan dokumen setelah update
        runValidators: true, // pastikan validasi schema tetap berjalan saat update
      })
      .exec();

    if (!updatedProduct) {
      throw new NotFoundException(`Product dengan ID ${id} tidak ditemukan`);
    }
    return updatedProduct;
  }

  async delete(id: string): Promise<{ message: string }> {
    this.validateObjectId(id);

    const deletedProduct = await this.productModel.findByIdAndDelete(id).exec();
    if (!deletedProduct) {
      throw new NotFoundException(`Product dengan ID ${id} tidak ditemukan`);
    }
    return { message: `Product dengan ID ${id} berhasil dihapus` };
  }

  /**
   * Mencari produk berdasarkan keyword pada field name (case-insensitive).
   * Menggunakan regex agar mendukung partial match, contoh: "lap" -> "Laptop".
   */
  async search(keyword: string): Promise<Product[]> {
    if (!keyword || keyword.trim().length === 0) {
      throw new BadRequestException('Query pencarian (q) tidak boleh kosong');
    }

    return this.productModel
      .find({ name: { $regex: keyword, $options: 'i' } })
      .sort({ createdAt: -1 })
      .exec();
  }
}
