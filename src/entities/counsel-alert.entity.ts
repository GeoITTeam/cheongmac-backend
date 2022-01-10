import { Column, Entity } from 'typeorm';
import BaseEntity from './base.entity';

@Entity('counsels_alert')
export class CounselAlertEntity extends BaseEntity {
  /**
   * 1: 온라인 상담
   * 2: 전화 상담
   */
  @Column({ type: 'smallint', default: 1 })
  type: 1 | 2;

  @Column({ name: 'user_name', type: 'varchar', length: 255 })
  userName: string;

  @Column({ name: 'user_phone_number', type: 'varchar', length: 255, default: '' })
  userPhoneNumber: string;

  @Column({ name: 'counsel_id', type: 'int' })
  counselId: number;

  @Column({ name: 'is_checked', type: 'tinyint', default: 0 })
  isChecked: 0 | 1;

  constructor(type: 1 | 2, userName: string, counselId: number, userPhoneNumber = '') {
    super();
    this.type = type;
    this.userName = userName;
    this.counselId = counselId;

    if (userPhoneNumber !== '') {
      this.userPhoneNumber = userPhoneNumber;
    }
  }

  setChecked(isChecked: boolean): void {
    this.isChecked = isChecked ? 1 : 0;
  }
}
