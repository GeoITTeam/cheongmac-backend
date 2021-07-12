import DayJS from 'dayjs';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { stringTransformer } from '@/utils';

@Entity('crm_schedule_event')
export default class ScheduleEventEntity {
  @ApiProperty({ type: Number })
  @PrimaryGeneratedColumn()
  seq: number;

  /**
   * 0: 메모
   * 1: 외래
   * 2: 수술
   * 3: 오프
   */
  @ApiProperty({ type: Number, default: 0 })
  @Column({ type: 'tinyint', default: 0 })
  type: number;

  /**
   * 원장님별 카테고리
   * 0: 기타
   * 1: 박용범
   * 2: 전진원
   * 3: 장지란
   * 4: 김대중
   * 5: 홍신호
   * 6: 배병호
   * 7: CT
   * 8: 초음파
   */
  @ApiProperty({ type: Number, default: 0 })
  @Column({ type: 'tinyint', default: 0 })
  category: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  title: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  description: string;

  @ApiProperty({ type: Date })
  @Column({ type: 'datetime', default: '0000-00-00 00:00:00' })
  start: Date;

  @ApiProperty({ type: Date })
  @Column({ type: 'datetime', default: '0000-00-00 00:00:00' })
  end: Date;

  @ApiProperty({ type: Number, default: 0 })
  @Column({ type: 'tinyint', default: 0 })
  isAllDay: number;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  signdate: number;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  uptodate: number;

  constructor(
    type: 0 | 1 | 2 | 3,
    category: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8,
    title: string,
    start: Date,
    end: Date,
    description?: string,
    isAllDay = false,
  ) {
    this.type = type;
    this.category = category;
    this.title = title;
    this.start = start;
    this.end = end;
    this.description = description || '';
    this.isAllDay = isAllDay ? 1 : 0;
    this.signdate = DayJS(new Date()).unix();
    this.uptodate = DayJS(new Date()).unix();
  }

  updateInfo(
    type: 0 | 1 | 2 | 3,
    category: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8,
    title: string,
    start: Date,
    end: Date,
    description?: string,
  ): void {
    this.type = type;
    this.category = category;
    this.title = title;
    this.start = start;
    this.end = end;
    this.description = description || '';
    this.uptodate = DayJS(new Date()).unix();
  }

  updateDate(start: Date, end: Date, category?: number, isAllDay?: boolean): void {
    this.start = start;
    this.end = end;
    if (category || category === 0) {
      this.category = category;
    }
    this.isAllDay = isAllDay ? 1 : 0;
    this.uptodate = DayJS(new Date()).unix();
  }
}
