import { Body, Controller, Get, Post, UsePipes } from '@nestjs/common';
import { AppService } from './app.service.js';
import { StringtoLowercasePipe } from './common/pipes/string-to-lowercase.pipe.js';

@Controller('test')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello() {
    return this.appService.getHello();
  }

  @UsePipes(StringtoLowercasePipe)
  @Post()
  create(@Body('title') title: string) {
    return `Movie ${title}`;
  }
}
