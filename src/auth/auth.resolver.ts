import { Context, Query, Resolver } from '@nestjs/graphql';
import { AuthService } from './auth.service.js';
import type { GqlContent } from '../common/interfaces/gql-contet.interfaces.js';

@Resolver()
export class AuthResolver {
  constructor(private readonly authService: AuthService) {}

  @Query(() => String)
  test(@Context() context: GqlContent) {
    console.log('context.req.headers', context.req.headers);

    return 'Hello World!';
  }
}
