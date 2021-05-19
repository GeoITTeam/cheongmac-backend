import DayJS from 'dayjs';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

export type SentSMSType = '0' | '1' | '2';

@Entity('crm_sms_send')
export default class SMSSendEntity {
  @ApiProperty({ type: Number })
  @PrimaryGeneratedColumn()
  seq: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  uid: string;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  resuid: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'send_user_code', type: 'varchar', length: 255, default: '' })
  sendUserCode: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'send_user_name', type: 'varchar', length: 255, default: '' })
  sendUserName: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'rev_user_code', type: 'varchar', length: 255, default: '' })
  revUserCode: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'rev_user_name', type: 'varchar', length: 255, default: '' })
  revUserName: string;

  @ApiProperty({ enum: ['0', '1', '2'] })
  @Column({
    name: 'sms_type',
    type: 'enum',
    enum: ['0', '1', '2'],
    default: '1',
  })
  smsType: SentSMSType;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'sms_to', type: 'varchar', length: 255, default: '' })
  smsTo: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'sms_from', type: 'varchar', length: 255, default: '' })
  smsFrom: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  msg: string;

  @ApiProperty({ type: Number })
  @Column({ type: 'datetime', default: '0000-00-00 00:00:00' })
  reqdate: Date;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  signdate: number;

  @ApiProperty({ type: String, maxLength: 3 })
  @Column({ type: 'char', length: 3, default: '01' })
  chkstate: string;

  constructor(senderUsername: string, receiverUsername: string, smsTo: string, smsFrom: string, msg: string) {
    this.sendUserName = senderUsername;
    this.revUserName = receiverUsername;
    this.smsTo = smsTo;
    this.smsFrom = smsFrom;
    this.msg = msg;
    this.reqdate = new Date();
    this.signdate = DayJS(new Date()).unix();
  }
}
