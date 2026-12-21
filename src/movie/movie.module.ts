import { TypeOrmModule } from '@nestjs/typeorm';
import { Module } from '@nestjs/common';
import { MovieService } from './movie.service.js';
import { MovieController } from './movie.controller.js';
import { MovieEntity } from './entities/movie.entitity.js';
import { ActorEntity } from '../actor/entities/actor.entitiy.js';
import { MoviePosterEntity } from './entities/poster. entity.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([MovieEntity, ActorEntity, MoviePosterEntity]),
  ],
  controllers: [MovieController],
  providers: [MovieService],
})
export class MovieModule {}
