import Dayjs from 'dayjs';
import { Column, Entity } from 'typeorm';
import BaseEntity from '../entities/base.entity';

export const getNameByCode = (code: '01' | '02' | '004' | '005' | '07' | '08' | '09'): string => {
  if (code === '02') {
    return '예약안내';
  }
  if (code === '004') {
    return '부경맘';
  }
  if (code === '005') {
    return '부경맘 확인';
  }
  if (code === '07') {
    return '부경맘 관계 확인';
  }
  if (code === '08') {
    return '부경맘 관계';
  }
  if (code === '09') {
    return '부산맘 카페 회원';
  }

  return '예약';
};

@Entity('notifications_alimtalk', { database: 'logs_dbo' })
export class NotificationAlimtalkEntity extends BaseEntity {
  /** 알림톡 타입
   * 01: 예약
   * 02: 예약안내
   * 004: 부경맘
   * 005: 부경맘 확인
   * 07: 부경맘 관계 확인
   * 08: 부경맘 관계
   * 09: 부산맘 카페 회원
   */
  @Column({ type: 'varchar', length: 255 })
  code: '01' | '02' | '004' | '005' | '07' | '08' | '09';

  @Column({ type: 'varchar', length: 255 })
  to: string;

  @Column({ type: 'longtext' })
  message: string;

  constructor(code: '01' | '02' | '004' | '005' | '07' | '08' | '09', to: string, message: string, signdate?: number) {
    super();
    this.code = code;
    this.to = to;
    this.message = message;

    if (signdate) {
      this.createdAt = Dayjs.unix(signdate).toDate();
      this.updatedAt = Dayjs.unix(signdate).toDate();
    }
  }
}
