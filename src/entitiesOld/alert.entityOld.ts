import DayJS from 'dayjs';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { stringTransformer } from '@/utils';

@Entity('crm_alert')
export default class AlertEntity {
  @ApiProperty({ type: Number })
  @PrimaryGeneratedColumn()
  seq: number;

  /**
   * 0: 온라인 상담
   * 1: 전화 상담
   */
  @ApiProperty({ type: Number, default: 0 })
  @Column({ type: 'tinyint', default: 0 })
  type: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'user_name', type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  userName: string;

  /**
   * 클릭 시 이동될 링크정보
   * Type 에 따라 link 값은 달라짐
   * 0: uid
   * 1: uid
   */
  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  link: string;

  /**
   * 0: 확인 전
   * 1: 확인 후
   */
  @ApiProperty({ type: Number, default: 0 })
  @Column({ name: 'is_checked', type: 'tinyint', default: 0 })
  isChecked: number;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  signdate: number;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  uptodate: number;

  constructor(type: 0 | 1, userName: string, link = '', isChecked = 0) {
    this.type = type;
    this.userName = userName;
    this.link = link;
    this.isChecked = isChecked;
    this.signdate = DayJS(new Date()).unix();
    this.uptodate = DayJS(new Date()).unix();
  }

  updateCheck(): void {
    this.isChecked = 1;
    this.uptodate = DayJS(new Date()).unix();
  }
}
