import DayJS from 'dayjs';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { stringTransformer } from '@/utils';

@Entity('crm_memlogin')
export default class MemLoginEntity {
  @ApiProperty({ type: Number })
  @PrimaryGeneratedColumn()
  seq: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'user_code', type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  userCode: string;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  connDate: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  connIP: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  connAgent: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  connReferer: string;

  constructor(userCode: string, isSignIn: boolean, connIP = '') {
    this.userCode = userCode;
    this.connDate = DayJS(new Date()).unix();
    this.connIP = connIP;
    this.connReferer = isSignIn ? '1' : '2';
  }
}
