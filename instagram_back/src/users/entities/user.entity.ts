import { Refreshtoken } from 'src/auth/entities/refreshToken.entity';
import { Column, Entity, Index, OneToMany } from 'typeorm';

@Index('email', ['email'], { unique: true })
@Entity('users', { schema: 'instagram' })
export class Users {
  @Column('varchar', { primary: true, name: 'id', length: 255 })
  id: string;

  @Column('varchar', { name: 'email', unique: true, length: 255 })
  email: string;

  @Column('varchar', { name: 'password', length: 255 })
  password: string;

  @Column('varchar', { name: 'nickname', length: 255 })
  nickname: string;

  @OneToMany(() => Refreshtoken, (refreshtoken) => refreshtoken.user)
  refreshtokens: Refreshtoken[];
}
