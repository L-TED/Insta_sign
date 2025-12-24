import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Users } from './entities/user.entity';
import { Refreshtoken } from 'src/auth/entities/refreshToken.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Users, Refreshtoken])],
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}
