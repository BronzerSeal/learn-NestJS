import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { MovieModule } from './movie/movie.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { getTypeOrmConfig } from './config/typeorm.config.js';
import { ReviewModule } from './review/review.module.js';
import { ActorModule } from './actor/actor.module.js';

@Module({
  controllers: [AppController],
  providers: [AppService],
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: getTypeOrmConfig,
      inject: [ConfigService],
    }),
    MovieModule,
    ReviewModule,
    ActorModule,
  ],
})
export class AppModule {}

// v2
// @Module({
//   controllers: [AppController],
//   providers: [AppService],
//   imports: [
//     ConfigModule.forRoot({
//       isGlobal: true,
//     }),
//     TypeOrmModule.forRootAsync({
//       imports: [ConfigModule],
//       useFactory: async (configService: ConfigService) => ({
//         type: 'postgres',
//         host: configService.getOrThrow<string>('POSTGRES_HOST'),
//         port: configService.getOrThrow<number>('POSTGRES_PORT'),
//         username: configService.getOrThrow<string>('POSTGRES_USER'),
//         password: configService.getOrThrow<string>('POSTGRES_PASSWORD'),
//         database: configService.getOrThrow<string>('POSTGRES_DATABASE'),
//         autoLoadEntities: true,
//         synchronize: true,
//       }),
//       inject: [ConfigService],
//     }),
//     MovieModule,
//   ],
// })
// export class AppModule {}
