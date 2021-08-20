import CryptoJS from 'crypto-js';
import DayJS from 'dayjs';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { stringTransformer } from '@/utils';

@Entity('crm_reserve')
export default class ReserveEntity {
  @ApiProperty({ type: Number })
  @PrimaryGeneratedColumn()
  seq: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  uid: string;

  /**
   * 01: 진료문의 (하지정맥류 문의)
   * 02: 진료문의 (혈관질환 문의)
   * 03: 진료문의 (자궁질환 문의)
   * 04: 진료문의 (기타 문의)
   * 11: 비용문의 (하지정맥류 문의)
   * 12: 비용문의 (혈관질환 문의)
   * 13: 비용문의 (자궁질환 문의)
   * 14: 비용문의 (기타 문의)
   */
  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  cate: string;

  @ApiProperty({ type: String, maxLength: 3 })
  @Column({ name: 'office_position', type: 'char', length: 3, default: '', transformer: stringTransformer })
  officePosition: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  subject: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  regdate: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  regtime: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'user_code', type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  userCode: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'user_name', type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  userName: string;

  @ApiProperty({ type: Number })
  @Column({ name: 'user_age', type: 'int', default: '', transformer: stringTransformer })
  userAge: number;

  @ApiProperty({ type: Number })
  @Column({
    name: 'user_height',
    type: 'decimal',
    precision: 10,
    scale: 2,
    default: '',
    transformer: stringTransformer,
  })
  userHeight: number;

  @ApiProperty({ type: Number })
  @Column({
    name: 'user_weight',
    type: 'decimal',
    precision: 10,
    scale: 2,
    default: '',
    transformer: stringTransformer,
  })
  userWeight: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'user_tel', type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  userTel: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'user_email', type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  userEmail: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 25, default: '', transformer: stringTransformer })
  area: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'interest_key', type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  interestKey: string;

  @ApiProperty({ type: String })
  @Column({ type: 'text', default: '', transformer: stringTransformer })
  contents: string;

  @ApiProperty({ type: String, maxLength: 3 })
  @Column({ type: 'char', length: 3, default: '0', transformer: stringTransformer })
  etc: string;

  @ApiProperty({ type: String })
  @Column({ type: 'text', default: '', transformer: stringTransformer })
  memo: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  chkstate: string;

  @ApiProperty({ type: Number })
  @Column({ name: 'chkstate_etc', type: 'int', default: 0 })
  chkstateEtc: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'talk_user', type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  talkUser: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'join_motive', type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  joinMotive: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'join_motive_etc', type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  joinMotiveEtc: string;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  signdate: number;

  /**
   * 답글이 달렸는지 or 전화상담이 완료되었는지 확인
   * 0: 확인 전
   * 1: 확인 완료
   */
  @ApiProperty({ type: String, maxLength: 3 })
  @Column({ type: 'char', length: 3, default: '0', transformer: stringTransformer })
  chk: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  resdate: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  restime: string;

  @ApiProperty({ type: String, maxLength: 3 })
  @Column({ type: 'char', length: 3, default: '0', transformer: stringTransformer })
  chkresend: string;

  @ApiProperty({ type: String, maxLength: 3 })
  @Column({ name: 'mem_target_int', type: 'char', length: 3, default: '0', transformer: stringTransformer })
  memTargetInt: string;

  @ApiProperty({ type: String, maxLength: 3 })
  @Column({ name: 'mem_target_op', type: 'char', length: 3, default: '0', transformer: stringTransformer })
  memTargetOp: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'remote_ip', type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  remoteIp: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  passwd: string;

  /**
   * reserve: 비공개 상담
   * reserve_open: 공개 상담
   * reserve_tel: 전화 상담
   */
  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'forum_id', type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  forumId: string;

  @ApiProperty({ type: String, maxLength: 3 })
  @Column({ type: 'char', length: 3, default: '0', transformer: stringTransformer })
  chksecert: string;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  ref: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'tmp_key', type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  tmpKey: string;

  constructor(
    subject: string,
    userName: string,
    contents: string,
    forumId: string,
    userTel = '',
    password = '',
    cate = '',
  ) {
    this.uid = DayJS(new Date()).valueOf().toString();
    this.subject = subject;
    this.userName = userName;
    this.contents = contents;
    this.forumId = forumId;
    this.userTel = userTel;
    this.signdate = DayJS(new Date()).unix();
    if (password !== '') {
      this.passwd = password;
    }
    if (cate !== '') {
      this.cate = cate;
    }
  }

  updateCheckState(chk: '0' | '1'): void {
    this.chk = chk;
  }

  increaseHit(): void {
    this.ref += 1;
  }
}
