import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ActorEntity } from './entities/actor.entitiy.js';
import { Repository } from 'typeorm';
import { CreateActorDto } from './dto/create-actor.sdto.js';

@Injectable()
export class ActorService {
  constructor(
    @InjectRepository(ActorEntity)
    private readonly actorRepository: Repository<ActorEntity>,
  ) {}

  async create(dto: CreateActorDto): Promise<ActorEntity> {
    const { name } = dto;
    const movie = this.actorRepository.create({ name });

    return await this.actorRepository.save(movie);
  }
}
