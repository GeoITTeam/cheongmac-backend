import DayJS from 'dayjs';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { stringTransformer } from '@/utils';

@Entity('crm_reserve_counsel')
export default class ReserveCounselEntity {
  @ApiProperty({ type: Number })
  @PrimaryGeneratedColumn()
  seq: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  uid: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'ans_type', type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  ansType: string;

  @ApiProperty({ type: String })
  @Column({ type: 'text', default: '', transformer: stringTransformer })
  contents: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'admin_name', type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  adminName: string;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  signdate: number;

  constructor(uid: string, contents: string, adminName: string, ansType = 'ONLINE') {
    this.uid = uid;
    this.contents = contents;
    this.adminName = adminName;
    this.signdate = DayJS(new Date()).unix();
    this.ansType = ansType;
  }

  setContents(contents: string): void {
    this.contents = contents;
    this.signdate = DayJS(new Date()).unix();
  }
}
