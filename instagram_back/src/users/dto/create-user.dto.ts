import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator';

export class CreateUserDto {
  @IsString()
  id: string;
  @IsEmail({}, { message: '이메일 형식이 아닙니다.' })
  email: string;
  @IsString()
  @MinLength(6, {
    message: '비밀번호는 최소 6 글자부터 20 글자까지 입력 가능합니다.',
  })
  @MaxLength(20, {
    message: '비밀번호는 최소 6 글자부터 20 글자까지 입력 가능합니다.',
  })
  password: string;
  @IsString()
  nickname: string;
}
