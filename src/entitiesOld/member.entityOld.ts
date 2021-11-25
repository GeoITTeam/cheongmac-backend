import CryptoJS from 'crypto-js';
import DayJS from 'dayjs';
import { Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { valueFromUserTypeOld } from '@/extensions';
import { generateRandomPassword, stringTransformer } from '@/utils';

export type CalendarType = '0' | '1' | '2';
export type CheckEmailType = '0' | '1' | '2';
export type CheckSMSType = '0' | '1' | '2';

@Entity('crm_member')
export default class MemberEntity {
  @ApiProperty({ type: Number })
  @PrimaryGeneratedColumn()
  seq: number;

  @ApiProperty({ type: Number, default: '' })
  @Column({ name: 'user_group', type: 'int', default: '', transformer: stringTransformer })
  userGroup: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'user_code', type: 'varchar', length: 255, transformer: stringTransformer })
  userCode: string;

  /**
   * 1: Admin
   * 2: Manager
   * 8: Withdrawal
   * 9: User
   */
  @ApiProperty({ type: String, maxLength: 3, default: '9' })
  @Column({ name: 'user_type', type: 'char', length: 3, default: '9', transformer: stringTransformer })
  userType: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, transformer: stringTransformer })
  @Index({ unique: true })
  id: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, transformer: stringTransformer })
  passwd: string;

  @ApiProperty({ type: Number, default: 0 })
  @Column({ name: 'pw_question', type: 'int', default: 0 })
  pwQuestion: number;

  @ApiProperty({ type: String, maxLength: 255, default: '' })
  @Column({ name: 'pw_answer', type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  pwAnsw: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  name: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  jumin: string;

  @ApiProperty({ type: String, maxLength: 3 })
  @Column({ type: 'char', length: 3, default: '1', transformer: stringTransformer })
  sex: string;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  age: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  tel: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  hp: string;

  @ApiProperty({ enum: ['0', '1', '2'] })
  @Column({
    type: 'enum',
    enum: ['0', '1', '2'],
    default: '2',
    transformer: stringTransformer,
  })
  chksms: CheckSMSType;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  zipcode: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  addr1: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  addr2: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  sido: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  gugun: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  dong: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'email_id', type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  emailId: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'email_domain', type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  emailDomain: string;

  @ApiProperty({ enum: ['0', '1', '2'] })
  @Column({
    type: 'enum',
    enum: ['0', '1', '2'],
    default: '2',
    transformer: stringTransformer,
  })
  chkemail: CheckEmailType;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  birthday: string;

  @ApiProperty({ enum: ['0', '1', '2'] })
  @Column({
    type: 'enum',
    enum: ['0', '1', '2'],
    default: '0',
  })
  calendar: CalendarType;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  duty: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'join_motive', type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  joinMotive: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'join_motive_etc', type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  joinMotiveEtc: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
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
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  connIP: string;

  @ApiProperty({ type: String })
  @Column({ type: 'text', default: '', transformer: stringTransformer })
  etc: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'LOCALADMIN', type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  localadmin: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'recomm_user_code', type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  recommUserCode: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'recomm_name', type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  recommName: string;

  @ApiProperty({ type: String, maxLength: 3 })
  @Column({ name: 'mem_target_int', type: 'char', length: 3, default: '0', transformer: stringTransformer })
  memTargetInt: string;

  @ApiProperty({ type: String, maxLength: 3 })
  @Column({ name: 'mem_target_op', type: 'char', length: 3, default: '0', transformer: stringTransformer })
  memTargetOp: string;

  constructor(
    id: string,
    password: string,
    name: string,
    hp: string,
    birthday: Date,
    userType = 'user',
    sex = '1',
    email = '',
    allowNotificationsSMS = false,
    allowNotificationsEmail = false,
  ) {
    this.id = id;
    this.passwd = password;
    this.name = name;
    this.hp = hp;
    this.userType = valueFromUserTypeOld(userType);
    this.sex = sex;
    this.emailId = email !== '' ? email.substring(0, email.lastIndexOf('@')) : '';
    this.emailDomain = email !== '' ? email.substring(email.lastIndexOf('@') + 1) : '';
    this.birthday = DayJS(birthday).format('YYYY-MM-DD');
    this.chksms = allowNotificationsSMS ? '1' : '2';
    this.chkemail = allowNotificationsEmail ? '1' : '2';
    this.signdate = DayJS(new Date()).unix();
    this.lastlogindate = DayJS(new Date()).unix();
  }

  patchInfo(
    email?: string,
    birthday?: Date,
    newPassword?: string,
    allowNotificationsSMS?: boolean,
    allowNotificationsEmail?: boolean,
  ): void {
    if (email && email !== '') {
      this.emailId = email !== '' ? email.substring(0, email.lastIndexOf('@')) : '';
      this.emailDomain = email !== '' ? email.substring(email.lastIndexOf('@') + 1) : '';
    }
    if (birthday) {
      this.birthday = DayJS(birthday).format('YYYY-MM-DD');
    }
    if (newPassword && newPassword !== '') {
      this.passwd = newPassword;
    }
    if (allowNotificationsSMS !== undefined && allowNotificationsSMS !== null) {
      this.chksms = allowNotificationsSMS === true ? '1' : '2';
    }
    if (allowNotificationsEmail !== undefined && allowNotificationsEmail !== null) {
      this.chkemail = allowNotificationsEmail === true ? '1' : '2';
    }
  }

  updateInfo(
    userType: 'admin' | 'manager' | 'withdrawal' | 'user',
    name: string,
    sex: string,
    birthday: Date,
    /* eslint-disable default-param-last */
    email = '',
    hp = '',
    /* eslint-enable */
    password?: string,
    allowNotificationsSMS?: boolean,
    allowNotificationsEmail?: boolean,
  ): void {
    this.userType = valueFromUserTypeOld(userType);
    this.name = name;
    this.sex = sex;
    this.emailId = email !== '' ? email.substring(0, email.lastIndexOf('@')) : '';
    this.emailDomain = email !== '' ? email.substring(email.lastIndexOf('@') + 1) : '';
    this.hp = hp !== '' ? hp : '';
    this.birthday = DayJS(birthday).format('YYYY-MM-DD');
    if (password) {
      this.passwd = password;
    }
    if (allowNotificationsSMS !== undefined && allowNotificationsSMS !== null) {
      this.chksms = allowNotificationsSMS === true ? '1' : '2';
    }
    if (allowNotificationsEmail !== undefined && allowNotificationsEmail !== null) {
      this.chkemail = allowNotificationsEmail === true ? '1' : '2';
    }
  }

  resetPassword(): string {
    const newPassword = generateRandomPassword();
    this.passwd = CryptoJS.MD5(newPassword).toString();
    return newPassword;
  }

  increaseVisit(): void {
    this.visit += 1;
    this.lastlogindate = DayJS(new Date()).unix();
  }

  setUserRank(userType: 'admin' | 'manager' | 'withdrawal' | 'user'): void {
    this.userType = valueFromUserTypeOld(userType);
  }
}
