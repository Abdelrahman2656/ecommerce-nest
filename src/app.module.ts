import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { MongooseModule } from '@nestjs/mongoose';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { resolve } from 'path';
import { AuthModule } from './Auth/auth.module';
import { DashboardModule } from './Dashboard/dashboard.module';
import { SellerModule } from './Seller/seller.module';
import { UserModule } from './User/user/user.module';
import { CategoryModule } from './User/Category/category.module';
import { CartModule } from './Dashboard/cart/cart.module';
import { OrderModule } from './User/Order/order.module';
import { CacheModule } from '@nestjs/cache-manager';
import { createKeyv } from '@keyv/redis';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: resolve('./.env'),
      isGlobal: true,
    }),
    ThrottlerModule.forRoot({
      throttlers: [
        {
          ttl: 60000,
          limit: 10,
        },
      ],
    }),
    CacheModule.registerAsync({
      useFactory: async () => {
        return {
          store: createKeyv('redis://localhost:6379'),
        };
      },
      isGlobal:true
    }),
    MongooseModule.forRoot(process.env.DB_URL as string),
    AuthModule,
    UserModule,
    CategoryModule,
    OrderModule,
    DashboardModule,
    SellerModule,
  ],
  controllers: [],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {}
