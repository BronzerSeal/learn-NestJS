import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '../../generated/prisma/client.js';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  //   constructor(configService: ConfigService) {
  //     const adapter = new PrismaBetterSqlite3({
  //       url: configService.getOrThrow<string>('DATABASE_URL'),
  //     });
  //     super({ adapter });
  //   }

  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
