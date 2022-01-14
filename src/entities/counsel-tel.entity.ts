import { Column, Entity } from 'typeorm';
import BaseEntity from './base.entity';

@Entity('counsels_tel')
export class CounselTelEntity extends BaseEntity {
  @Column({ name: 'user_name', type: 'varchar', length: 255, default: '' })
  userName: string;

  @Column({ name: 'user_phone_number', type: 'varchar', length: 255, default: '' })
  userPhoneNumber: string;

  /**
   * 1: 예약문의
   * 2: 수술문의
   * 3: 비용문의
   * 4: 진료문의
   */
  @Column({ type: 'smallint', default: 1 })
  type: 1 | 2 | 3 | 4;

  @Column({ type: 'varchar', length: 255, default: '' })
  charge: string;

  @Column({ name: 'is_done', type: 'tinyint', default: 0 })
  isDone: 0 | 1;

  @Column({ name: 'done_date', type: 'datetime', default: '1000-01-01 00:00:00' })
  doneDate: Date;

  constructor(userName: string, userPhoneNumber: string, type: 1 | 2 | 3 | 4) {
    super();
    this.userName = userName;
    this.userPhoneNumber = userPhoneNumber;
    this.type = type;
  }

  setDone(charge: string): void {
    this.charge = charge;
    this.isDone = 1;
    this.doneDate = new Date();
  }
}
