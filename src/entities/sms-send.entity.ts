import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

export type SentSMSType = '0' | '1' | '2';

@Entity('crm_sms_send')
export default class SMSSendEntity {
  @ApiProperty({ type: Number })
  @PrimaryGeneratedColumn()
  readonly seq: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly uid: string;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  readonly resuid: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'send_user_code', type: 'varchar', length: 255, default: '' })
  readonly sendUserCode: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'send_user_name', type: 'varchar', length: 255, default: '' })
  readonly sendUserName: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'rev_user_code', type: 'varchar', length: 255, default: '' })
  readonly revUserCode: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'rev_user_name', type: 'varchar', length: 255, default: '' })
  readonly revUserName: string;

  @ApiProperty({ enum: ['0', '1', '2'] })
  @Column({
    name: 'sms_type',
    type: 'enum',
    enum: ['0', '1', '2'],
    default: '1',
  })
  readonly smsType: SentSMSType;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'sms_to', type: 'varchar', length: 255, default: '' })
  readonly smsTo: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'sms_from', type: 'varchar', length: 255, default: '' })
  readonly smsFrom: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly msg: string;

  @ApiProperty({ type: Number })
  @Column({ type: 'datetime', default: '0000-00-00 00:00:00' })
  readonly reqdate: Date;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  readonly signdate: number;

  @ApiProperty({ type: String, maxLength: 3 })
  @Column({ type: 'char', length: 3, default: '01' })
  readonly chkstate: string;
}
