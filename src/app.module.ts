import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
// import { AppController } from './app.controller.js';
// import { AppService } from './app.service.js';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module.js';
import { GraphQLModule } from '@nestjs/graphql';
import { getGraphQlConfig } from './config/graphql.config.js';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
// import { LoggingMiddleware } from './common/middlewares/logger.middleware.js';
import { AuthModule } from './auth/auth.module.js';
import { UserModule } from './user/user.module.js';

@Module({
  // controllers: [AppController],
  // providers: [AppService],
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    GraphQLModule.forRootAsync({
      driver: ApolloDriver,
      imports: [ConfigModule],
      useFactory: getGraphQlConfig,
      inject: [ConfigService],
    }),
    PrismaModule,
    AuthModule,
    UserModule,
  ],
})
export class AppModule {
  // configure(consumer: MiddlewareConsumer) {
  //   consumer.apply(LoggingMiddleware).forRoutes('*');
  // }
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
