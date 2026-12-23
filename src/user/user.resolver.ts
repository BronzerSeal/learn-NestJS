import { Mutation, Resolver, Query } from '@nestjs/graphql';
import { UserService } from './user.service.js';
import { userModel } from './models/user.model.js';

@Resolver()
export class UserResolver {
  constructor(private readonly userService: UserService) {}

  @Query(() => [userModel])
  getUser() {
    return this.userService.findAll();
  }
}
