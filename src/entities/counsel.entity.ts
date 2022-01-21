import { Column, Entity, OneToMany } from 'typeorm';
import BaseEntity from './base.entity';

@Entity('counsels')
export class CounselEntity extends BaseEntity {
  @Column({ name: 'user_name', type: 'varchar', length: 255, default: '' })
  userName: string;

  @Column({ name: 'user_phone_number', type: 'varchar', length: 255, default: '' })
  userPhoneNumber: string;

  @Column({ type: 'varchar', length: 255, default: '' })
  title: string;

  @Column({ type: 'longtext', default: '' })
  contents: string;

  @Column({ name: 'password_hash', type: 'varchar', length: 255, default: '' })
  passwordHash: string;

  @Column({ name: 'has_answer', type: 'tinyint', default: 0 })
  hasAnswer: 0 | 1;

  @Column({ type: 'int', default: 0 })
  hits: number;

  @OneToMany('counsels_answer', 'counsel')
  answers: any[];

  @OneToMany('counsels_attachments', 'counsel')
  attachments: any[];

  constructor(userName: string, userPhoneNumber: string, title: string, contents: string, passwordHash = '') {
    super();
    this.userName = userName;
    this.userPhoneNumber = userPhoneNumber;
    this.title = title;
    this.contents = contents;
    if (passwordHash !== '') {
      this.passwordHash = passwordHash;
    }
  }

  updateHasAnswer(hasAnswer: boolean): void {
    this.hasAnswer = hasAnswer ? 1 : 0;
  }

  increaseHit(): void {
    this.hits += 1;
  }
}
