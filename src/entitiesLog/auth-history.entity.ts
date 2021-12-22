import { Column, Entity } from 'typeorm';
import BaseEntity from '../entities/base.entity';

@Entity('auth_history', { database: 'logs_dbo' })
export class AuthHistoryEntity extends BaseEntity {
  @Column({ name: 'username', type: 'varchar', length: 255 })
  userName: string;

  /**
   * 1: 로그인
   * 2: 로그아웃
   */
  @Column({ type: 'smallint' })
  type: 1 | 2;

  constructor(userName: string, isSignIn: boolean) {
    super();
    this.userName = userName;
    this.type = isSignIn ? 1 : 2;
  }
}
