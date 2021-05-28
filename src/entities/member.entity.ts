import CryptoJS from 'crypto-js';
import DayJS from 'dayjs';
import { Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

export type CalendarType = '0' | '1' | '2';
export type CheckEmailType = '0' | '1' | '2';
export type CheckSMSType = '0' | '1' | '2';

@Entity('crm_member')
export default class MemberEntity {
  @ApiProperty({ type: Number })
  @PrimaryGeneratedColumn()
  seq: number;

  @ApiProperty({ type: Number, nullable: true })
  @Column({ name: 'user_group', type: 'int', nullable: true })
  userGroup?: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'user_code', type: 'varchar', length: 255 })
  userCode: string;

  /**
   * 1: Admin
   * 2: Manager
   * 8: Withdrawal
   * 9: User
   */
  @ApiProperty({ type: String, maxLength: 3 })
  @Column({ name: 'user_type', type: 'char', length: 3, default: '9' })
  userType: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255 })
  @Index({ unique: true })
  id: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255 })
  passwd: string;

  @ApiProperty({ type: Number, nullable: true })
  @Column({ name: 'pw_question', type: 'int', nullable: true })
  pwQuestion?: number;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  @Column({ name: 'pw_answer', type: 'varchar', length: 255, nullable: true })
  pwAnswer?: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  name: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  jumin: string;

  @ApiProperty({ type: String, maxLength: 3 })
  @Column({ type: 'char', length: 3, default: '1' })
  sex: string;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  age: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  tel: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  hp: string;

  @ApiProperty({ enum: ['0', '1', '2'] })
  @Column({
    type: 'enum',
    enum: ['0', '1', '2'],
    default: '2',
  })
  chksms: CheckSMSType;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  zipcode: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  addr1: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  addr2: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  sido: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  gugun: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  dong: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'email_id', type: 'varchar', length: 255, default: '' })
  emailId: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'email_domain', type: 'varchar', length: 255, default: '' })
  emailDomain: string;

  @ApiProperty({ enum: ['0', '1', '2'] })
  @Column({
    type: 'enum',
    enum: ['0', '1', '2'],
    default: '2',
  })
  chkemail: CheckEmailType;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  birthday: string;

  @ApiProperty({ enum: ['0', '1', '2'] })
  @Column({
    type: 'enum',
    enum: ['0', '1', '2'],
    default: '0',
  })
  calendar: CalendarType;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  duty: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'join_motive', type: 'varchar', length: 255, default: '' })
  joinMotive: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'join_motive_etc', type: 'varchar', length: 255, default: '' })
  joinMotiveEtc: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  interest: string;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  signdate: number;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  modifydate: number;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 9 })
  per: number;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  visit: number;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  lastlogindate: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  connIP: string;

  @ApiProperty({ type: String })
  @Column({ type: 'text', default: '' })
  etc: string;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  @Column({ name: 'LOCALADMIN', type: 'varchar', length: 255, nullable: true })
  localadmin?: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'recomm_user_code', type: 'varchar', length: 255, default: '' })
  recommUserCode: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'recomm_name', type: 'varchar', length: 255, default: '' })
  recommName: string;

  @ApiProperty({ type: String, maxLength: 3 })
  @Column({ name: 'mem_target_int', type: 'char', length: 3, default: '0' })
  memTargetInt: string;

  @ApiProperty({ type: String, maxLength: 3 })
  @Column({ name: 'mem_target_op', type: 'char', length: 3, default: '0' })
  memTargetOp: string;

  constructor(id: string, password: string, name: string, hp: string, userType = '9', sex = '1', email = '') {
    this.id = id;
    this.passwd = CryptoJS.MD5(password).toString();
    this.name = name;
    this.hp = hp;
    this.userType = userType;
    this.sex = sex;
    this.emailId = email !== '' ? email.substring(0, email.lastIndexOf('@')) : '';
    this.emailDomain = email !== '' ? email.substring(email.lastIndexOf('@') + 1) : '';
    this.signdate = DayJS(new Date()).unix();
    this.lastlogindate = DayJS(new Date()).unix();
  }

  updateInfo(userType: string, name: string, sex: string, email = '', hp = '', password?: string): void {
    this.userType = userType;
    this.name = name;
    this.sex = sex;
    this.emailId = email !== '' ? email.substring(0, email.lastIndexOf('@')) : '';
    this.emailDomain = email !== '' ? email.substring(email.lastIndexOf('@') + 1) : '';
    this.hp = hp !== '' ? hp : '';
    if (password) {
      this.passwd = CryptoJS.MD5(password).toString();
    }
  }

  increaseVisit(): void {
    this.visit += 1;
    this.lastlogindate = DayJS(new Date()).unix();
  }

  setUserRank(userType: string): void {
    this.userType = userType;
  }
}
