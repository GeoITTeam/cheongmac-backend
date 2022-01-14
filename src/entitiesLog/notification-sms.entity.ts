import { Column, Entity } from 'typeorm';
import BaseEntity from '../entities/base.entity';

@Entity('notifications_sms', { database: 'logs_dbo' })
export class NotificationSMSEntity extends BaseEntity {
  /** 알림 타입
   * 0: 타입없음
   * 1: 온라인상담 알림
   * 2: 휴대폰 인증 알림 (타입없음)
   * 3: 휴대폰 인증 알림 (회원가입)
   * 4: 휴대폰 인증 알림 (아이디 찾기)
   * 5: 휴대폰 인증 알림 (비밀번호 찾기)
   * 6: 전화상담 알림
   */
  @Column({ type: 'smallint', default: 0 })
  type: 0 | 1 | 2 | 3 | 4 | 5 | 6;

  @Column({ type: 'varchar', length: 255 })
  receiver: string;

  @Column({ type: 'varchar', length: 255 })
  from: string;

  @Column({ type: 'varchar', length: 255 })
  to: string;

  @Column({ type: 'varchar', length: 255 })
  message: string;

  @Column({ name: 'reservation_date', type: 'datetime', default: '1000-01-01 00:00:00' })
  reservationDate: Date;

  constructor(
    receiver: string,
    from: string,
    to: string,
    message: string,
    reservationDate?: Date,
    type: 0 | 1 | 2 | 3 | 4 | 5 | 6 = 0,
  ) {
    super();
    this.type = type;
    this.receiver = receiver;
    this.from = from;
    this.to = to;
    this.message = message;

    if (reservationDate) {
      this.reservationDate = reservationDate;
    }
  }
}
