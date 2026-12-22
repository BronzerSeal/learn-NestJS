import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { MovieModule } from './movie/movie.module.js';
import { ConfigModule } from '@nestjs/config';
import { ReviewModule } from './review/review.module.js';
import { ActorModule } from './actor/actor.module.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { LoggingMiddleware } from './common/middlewares/logger.middleware.js';

@Module({
  controllers: [AppController],
  providers: [AppService],
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PrismaModule,
    MovieModule,
    ReviewModule,
    ActorModule,
    PrismaModule,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggingMiddleware).forRoutes('*');
  }
}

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
