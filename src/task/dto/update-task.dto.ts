import { IsBoolean, IsNotEmpty, IsString, Length } from 'class-validator';

export class UpdateTaskDto {
  @IsString({ message: 'Title should be string' })
  @IsNotEmpty({ message: 'Title cannot be empty' })
  @Length(2, 40, { message: 'Title must be from 2 to 40 chars' })
  title: string;

  @IsBoolean({ message: 'status should be Boolean' })
  isCompleted: boolean;
}
