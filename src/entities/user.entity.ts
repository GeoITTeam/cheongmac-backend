import { Column, Entity } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { generateRandomPassword } from '@/utils';
import BaseEntity from './base.entity';

export const genderFromValue = (value: 1 | 2): 'male' | 'female' => {
  if (value === 2) {
    return 'female';
  }

  return 'male';
};

export const rankFromValue = (value: 0 | 1 | 2 | 3): 'withdrawal' | 'admin' | 'manager' | 'member' => {
  if (value === 0) {
    return 'withdrawal';
  }
  if (value === 1) {
    return 'admin';
  }
  if (value === 2) {
    return 'manager';
  }

  return 'member';
};

export const valueFromRank = (userType: 'withdrawal' | 'admin' | 'manager' | 'member'): 0 | 1 | 2 | 3 => {
  if (userType === 'withdrawal') {
    return 0;
  }
  if (userType === 'admin') {
    return 1;
  }
  if (userType === 'manager') {
    return 2;
  }

  return 3;
};

@Entity('users')
export class UserEntity extends BaseEntity {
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
   * 3: Member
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

  @ApiProperty({ type: Date })
  @Column({ name: 'signined_at', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  signInedAt: Date;

  constructor(
    username: string,
    passwordHash: string,
    name: string,
    phoneNumber: string,
    birthday: Date,
    socialType: 0 | 1 | 2,
    socialId = '',
    rank: 'withdrawal' | 'admin' | 'manager' | 'member' = 'member',
    isFemale = true,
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
    this.gender = isFemale ? 2 : 1;
    this.email = email;
    this.birthday = birthday;
    this.socialType = socialType;
    this.socialId = socialId;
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
    userType: 'withdrawal' | 'admin' | 'manager' | 'member',
    name: string,
    isFemale: boolean,
    birthday: Date,
    passwordHash?: string,
    allowNotificationsSMS?: boolean,
    allowNotificationsEmail?: boolean,
    email = '',
    phoneNumber = '',
  ): void {
    this.rank = valueFromRank(userType);
    this.name = name;
    this.gender = isFemale ? 2 : 1;
    this.email = email !== '' ? email : '';
    this.phoneNumber = phoneNumber !== '' ? phoneNumber : '';
    this.birthday = birthday;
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

  setUserRank(userType: 'admin' | 'manager' | 'withdrawal' | 'member'): void {
    this.rank = valueFromRank(userType);
  }

  updateSignInedAt(): void {
    this.signInedAt = new Date();
  }
}
