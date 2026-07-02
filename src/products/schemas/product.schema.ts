import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type ProductDocument = HydratedDocument<Product>;

@Schema({ timestamps: true }) // otomatis menambahkan createdAt & updatedAt
export class Product {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ required: true, min: 0 })
  price: number;

  @Prop({ trim: true, default: '' })
  description: string;

  @Prop({ trim: true, default: 'uncategorized' })
  category: string;

  @Prop({ default: 0, min: 0 })
  stock: number;

  @Prop({ default: true })
  isAvailable: boolean;
}

export const ProductSchema = SchemaFactory.createForClass(Product);

// Index text search untuk mempercepat pencarian berdasarkan name & description
ProductSchema.index({ name: 'text', description: 'text' });
