import { Injectable } from '@nestjs/common';

@Injectable()
export class UserService {
  private users = [
    { id: 1, username: 'john doe', email: 'john.doe.gmail.com' },
    { id: 2, username: 'ads ooo', email: 'ads.ooo.gmail.com' },
    { id: 3, username: 'Marins', email: 'Marins.gmail.com' },
  ];

  findAll() {
    return this.users;
  }
}
