import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';
import { isDev } from '../utils/isDev.utils.js';
import { ConfigService } from '@nestjs/config';
import { GqlContent } from '../common/interfaces/gql-contet.interfaces.js';

export async function getGraphQlConfig(): Promise<ApolloDriverConfig> {
  return {
    driver: ApolloDriver,
    autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
    sortSchema: true,
    // playground: isDev(ConfigService),
    context: ({ req, res }: GqlContent) => ({ req, res }),
  };
}
