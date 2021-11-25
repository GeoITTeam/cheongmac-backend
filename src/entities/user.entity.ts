import { Column, Entity } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { valueFromRank } from '@/extensions';
import { generateRandomPassword } from '@/utils';
import BaseEntity from './base.entity';

@Entity('users')
export default class UserEntity extends BaseEntity {
  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  username: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'password_hash', type: 'varchar', length: 255, default: '' })
  passwordHash: string;

  /** 유저 등급 타입
   * 0: Withdrawl
   * 1: Admin
   * 2: Manager
   * 3: User
   */
  @ApiProperty({ type: Number })
  @Column({ type: 'smallint', default: 0 })
  rank: 0 | 1 | 2 | 3;

  /** 유저 등급 타입
   * 0: Non-Social
   * 1: 네이버
   * 2: 카카오
   */
  @ApiProperty({ type: Number })
  @Column({ name: 'social_type', type: 'smallint', default: 0 })
  socialType: 0 | 1 | 2;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'social_id', type: 'varchar', length: 255, default: '' })
  socialId: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  name: string;

  /**
   * 1: 남자
   * 2: 여자
   */
  @ApiProperty({ type: Number })
  @Column({ type: 'smallint', default: 1 })
  gender: 1 | 2;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'phone_number', type: 'varchar', length: 255, default: '' })
  phoneNumber: string;

  @ApiProperty({ type: Date })
  @Column({ type: 'datetime', default: '1000-01-01 00:00:00' })
  birthday: Date;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  email: string;

  @ApiProperty({ type: Number })
  @Column({ name: 'receive_sms', type: 'tinyint', default: 0 })
  receiveSms: number;

  @ApiProperty({ type: Number })
  @Column({ name: 'receive_email', type: 'tinyint', default: 0 })
  receiveEmail: number;

  constructor(
    username: string,
    passwordHash: string,
    name: string,
    phoneNumber: string,
    birthday: Date,
    rank: 'withdrawal' | 'admin' | 'manager' | 'user' = 'user',
    isMale = true,
    email = '',
    allowNotificationsSMS = false,
    allowNotificationsEmail = false,
  ) {
    super();
    this.username = username;
    this.passwordHash = passwordHash;
    this.name = name;
    this.phoneNumber = phoneNumber;
    this.rank = valueFromRank(rank);
    this.gender = isMale ? 1 : 2;
    this.email = email;
    this.birthday = birthday;
    this.receiveSms = allowNotificationsSMS === true ? 1 : 0;
    this.receiveEmail = allowNotificationsEmail === true ? 1 : 0;
  }

  patchInfo(
    email?: string,
    birthday?: Date,
    newPasswordHash?: string,
    allowNotificationsSMS?: boolean,
    allowNotificationsEmail?: boolean,
  ): void {
    if (email && email !== '') {
      this.email = email;
    }
    if (birthday) {
      this.birthday = birthday;
    }
    if (newPasswordHash && newPasswordHash !== '') {
      this.passwordHash = newPasswordHash;
    }
    if (allowNotificationsSMS !== undefined && allowNotificationsSMS !== null) {
      this.receiveSms = allowNotificationsSMS === true ? 1 : 0;
    }
    if (allowNotificationsEmail !== undefined && allowNotificationsEmail !== null) {
      this.receiveEmail = allowNotificationsEmail === true ? 1 : 0;
    }
  }

  updateInfo(
    userType: 'withdrawal' | 'admin' | 'manager' | 'user',
    name: string,
    gender: 1 | 2,
    email: string,
    phoneNumber: string,
    passwordHash?: string,
    allowNotificationsSMS?: boolean,
    allowNotificationsEmail?: boolean,
  ): void {
    this.rank = valueFromRank(userType);
    this.name = name;
    this.gender = gender;
    this.email = email;
    this.phoneNumber = phoneNumber !== '' ? phoneNumber : '';
    if (passwordHash) {
      this.passwordHash = passwordHash;
    }
    if (allowNotificationsSMS !== undefined && allowNotificationsSMS !== null) {
      this.receiveSms = allowNotificationsSMS === true ? 1 : 0;
    }
    if (allowNotificationsEmail !== undefined && allowNotificationsEmail !== null) {
      this.receiveEmail = allowNotificationsEmail === true ? 1 : 0;
    }
  }

  resetPassword(): string {
    const newPassword = generateRandomPassword();
    this.passwordHash = CryptoJS.MD5(newPassword).toString();
    return newPassword;
  }

  setUserRank(userType: 'admin' | 'manager' | 'withdrawal' | 'user'): void {
    this.rank = valueFromRank(userType);
  }
}
