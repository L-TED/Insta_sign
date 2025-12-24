import { PartialType } from '@nestjs/swagger';
import { CreateUserDto } from './create-user.dto';
import { IsString, MaxLength, MinLength } from 'class-validator';

export class UpdateUserDto extends PartialType(CreateUserDto) {
  @IsString()
  @MinLength(6, { message: '최소 6 글자부터 20 글자까지 입력 가능합니다.' })
  @MaxLength(20, { message: '최소 6 글자부터 20 글자까지 입력 가능합니다.' })
  password: string;
  @IsString()
  nickname: string;
}
