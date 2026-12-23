import { Controller } from '@nestjs/common';
import { MovieService } from './movie.service.js';

@Controller('movie')
export class MovieController {
  constructor(private readonly movieService: MovieService) {}
}
