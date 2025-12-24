import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { Refreshtoken } from './entities/refreshToken.entity';

@Injectable()
export class TokenService {
  constructor(
    @InjectRepository(Refreshtoken)
    private refreshTokenRepo: Repository<Refreshtoken>,
    private jwtService: JwtService,
  ) {}

  generateAccessToken(userId: string) {
    return this.jwtService.sign({ sub: userId }, { expiresIn: '10m' });
  }

  validateAccessToken(token: string) {
    return this.jwtService.verify(token);
  }

  async generateRefreshToken(userId: string) {
    const refreshToken = this.jwtService.sign(
      { sub: userId },
      { expiresIn: '30m' },
    );

    // 해당 userId의 모든 기존 토큰을 revoke 처리
    await this.refreshTokenRepo.update(
      { userId, isRevoked: false },
      { isRevoked: true },
    );

    const hashToken = await bcrypt.hash(refreshToken, 10);
    const newToken = await this.refreshTokenRepo.create({
      hashToken,
      userId,
      isRevoked: false,
      expiresAt: new Date(Date.now() + 30 * 60 * 1000),
    });
    await this.refreshTokenRepo.save(newToken);
    return refreshToken;
  }

  async validateRefreshToken(token: string) {
    try {
      await this.jwtService.verify(token);
      const payload = this.jwtService.decode(token);
      const getToken = await this.refreshTokenRepo.findOne({
        where: { userId: payload.sub },
      });
      if (!getToken)
        throw new UnauthorizedException('리프레쉬 토큰이 존재하지 않습니다.');
      const isSame = await bcrypt.compare(token, getToken?.hashToken ?? '');
      if (!isSame || getToken.isRevoked || getToken.expiresAt < new Date())
        throw new UnauthorizedException('리프레쉬 토큰이 유효하지 않습니다.');
      return await this.generateAccessToken(payload.sub);
    } catch (e) {
      throw new UnauthorizedException('리프레쉬 토큰이 유효하지 않습니다.');
    }
  }
}
