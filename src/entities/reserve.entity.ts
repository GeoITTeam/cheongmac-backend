import DayJS from 'dayjs';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity('crm_reserve')
export default class ReserveEntity {
  @ApiProperty({ type: Number })
  @PrimaryGeneratedColumn()
  seq: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  uid: string;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  @Column({ type: 'varchar', length: 255, nullable: true })
  cate?: string;

  @ApiProperty({ type: String, maxLength: 3, nullable: true })
  @Column({ name: 'office_position', type: 'char', length: 3, nullable: true })
  officePosition?: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  subject: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  regdate: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  regtime: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'user_code', type: 'varchar', length: 255, default: '' })
  userCode: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'user_name', type: 'varchar', length: 255, default: '' })
  userName: string;

  @ApiProperty({ type: Number, nullable: true })
  @Column({ name: 'user_age', type: 'int', nullable: true })
  userAge?: number;

  @ApiProperty({ type: Number, nullable: true })
  @Column({ name: 'user_height', type: 'decimal', precision: 10, scale: 2, nullable: true })
  userHeight?: number;

  @ApiProperty({ type: Number, nullable: true })
  @Column({ name: 'user_weight', type: 'decimal', precision: 10, scale: 2, nullable: true })
  userWeight?: number;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  @Column({ name: 'user_tel', type: 'varchar', length: 255, nullable: true })
  userTel?: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'user_email', type: 'varchar', length: 255, default: '' })
  userEmail: string;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  @Column({ type: 'varchar', length: 255, nullable: true })
  area?: string;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  @Column({ name: 'interest_key', type: 'varchar', length: 255, nullable: true })
  interestKey?: string;

  @ApiProperty({ type: String })
  @Column({ type: 'text', default: '' })
  contents: string;

  @ApiProperty({ type: String, maxLength: 3 })
  @Column({ type: 'char', length: 3, default: '0' })
  etc: string;

  @ApiProperty({ type: String })
  @Column({ type: 'text', default: '' })
  memo: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  chkstate: string;

  @ApiProperty({ type: Number })
  @Column({ name: 'chkstate_etc', type: 'int', default: 0 })
  chkstateEtc: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'talk_user', type: 'varchar', length: 255, default: '' })
  talkUser: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'join_motive', type: 'varchar', length: 255, default: '' })
  joinMotive: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'join_motive_etc', type: 'varchar', length: 255, default: '' })
  joinMotiveEtc: string;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  signdate: number;

  @ApiProperty({ type: String, maxLength: 3 })
  @Column({ type: 'char', length: 3, default: '0' })
  chk: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  resdate: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  restime: string;

  @ApiProperty({ type: String, maxLength: 3 })
  @Column({ type: 'char', length: 3, default: '0' })
  chkresend: string;

  @ApiProperty({ type: String, maxLength: 3 })
  @Column({ name: 'mem_target_int', type: 'char', length: 3, default: '0' })
  memTargetInt: string;

  @ApiProperty({ type: String, maxLength: 3 })
  @Column({ name: 'mem_target_op', type: 'char', length: 3, default: '0' })
  memTargetOp: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'remote_ip', type: 'varchar', length: 255, default: '' })
  remoteIp: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  passwd: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'forum_id', type: 'varchar', length: 255, default: '' })
  forumId: string;

  @ApiProperty({ type: String, maxLength: 3 })
  @Column({ type: 'char', length: 3, default: '0' })
  chksecert: string;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  ref: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'tmp_key', type: 'varchar', length: 255, default: '' })
  tmpKey: string;

  constructor(subject: string, userName: string, contents: string, forumId: string, userTel = '', password = '') {
    this.uid = DayJS(new Date()).valueOf().toString();
    this.subject = subject;
    this.userName = userName;
    this.contents = contents;
    this.forumId = forumId;
    this.userTel = userTel;
    this.passwd = password;
    this.signdate = DayJS(new Date()).unix();
  }

  updateCheckState(chk: '0' | '1'): void {
    this.chk = chk;
  }
}
