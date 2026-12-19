import {
  IsArray,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsPositive,
  IsString,
  IsUrl,
  IsUUID,
  Length,
  Matches,
  MinLength,
} from 'class-validator';
import { StartsWith } from '../decorators/start-with.decorator.js';

export enum TaskTag {
  WORK = 'work',
  STUDY = 'study',
  HOME = 'home',
}

export class CreateTaskDto {
  @IsString()
  @IsNotEmpty()
  // @StartsWith('Task:')
  @Length(2, 40)
  title: string;

  @IsString()
  @IsOptional()
  description: string;

  @IsInt({ message: 'Priority should be number' })
  @IsPositive()
  @IsOptional()
  priority: number;

  @IsArray()
  @IsEnum(TaskTag, { each: true, message: 'cannot be TAG' })
  @IsOptional()
  tags: TaskTag[];

  // @IsString()
  // @MinLength(6)
  // @Matches(/^(?=.*[A-Z]) (?=.*[0-9]).+$/)
  // password: string;

  // @IsUrl({ protocols: ['https'] })
  // websiteUrl: string;

  // @IsUUID('4')
  // userId: string;
}
