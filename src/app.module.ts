import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ProductsModule } from './products/products.module';

@Module({
  imports: [
    // Load environment variables dari .env, tersedia global di seluruh app
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // Koneksi ke MongoDB Atlas
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        uri: configService.get<string>('MONGODB_URI'),
        retryWrites: true,
        w: 'majority',
        maxPoolSize: 10,
        serverSelectionTimeoutMS: 5000,
      }),
      inject: [ConfigService],
    }),

    ProductsModule,
  ],
})
export class AppModule {}
