import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Refreshtoken } from './entities/refreshToken.entity';
import { Users } from 'src/users/entities/user.entity';
import { Repository } from 'typeorm';
import { LoginDto } from './dto/login.dto';
import { TokenService } from './token.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Refreshtoken)
    private refreshTokenRepo: Repository<Refreshtoken>,
    @InjectRepository(Users) private usersRepo: Repository<Users>,
    private tokenService: TokenService,
  ) {}

  async login(loginDto: LoginDto) {
    const { email, password } = loginDto;
    const user = await this.usersRepo.findOne({ where: { email } });
    if (!user)
      throw new UnauthorizedException(
        '유저 정보가 존재하지 않는 이메일입니다.',
      );

    const comparePW = await bcrypt.compare(password, user.password);
    if (!comparePW)
      throw new UnauthorizedException('비밀번호가 일치하지 않습니다.');

    const access = this.tokenService.generateAccessToken(user.id);
    const refresh = await this.tokenService.generateRefreshToken(user.id);

    return { access, refresh };
  }

  async logout(userId: string) {
    const user = await this.refreshTokenRepo.findOne({
      where: { userId: userId },
    });
    if (!user) throw new UnauthorizedException('로그인 상태가 아닙니다.');
    const userID = user.userId;
    await this.refreshTokenRepo.remove(user);

    return `ID: ${userID} 로그아웃이 완료되었습니다.`;
  }

  async validToken(token: string) {
    return this.tokenService.validateAccessToken(token);
  }
  async validRefreshToken(refreshToken: string) {
    return this.tokenService.validateRefreshToken(refreshToken);
  }
}
