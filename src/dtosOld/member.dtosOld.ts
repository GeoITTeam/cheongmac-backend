import { ApiProperty } from '@nestjs/swagger';

export class MemberDetailDto {
  @ApiProperty({ type: Number })
  seq: number;

  @ApiProperty({ type: String, maxLength: 3 })
  userType: string;

  @ApiProperty({ type: String, maxLength: 255 })
  id: string;

  @ApiProperty({ type: String, maxLength: 255 })
  name: string;

  @ApiProperty({ enum: ['male', 'female'] })
  sex: 'male' | 'female';

  @ApiProperty({ type: String, maxLength: 255 })
  hp: string;

  @ApiProperty({ type: String, maxLength: 255 })
  email: string;

  @ApiProperty({ type: Date })
  birthday: Date;

  @ApiProperty({ type: Boolean })
  allowNotificationsSMS: boolean;

  @ApiProperty({ type: Boolean })
  allowNotificationsEmail: boolean;

  @ApiProperty({ type: Date })
  createdAt: Date;

  @ApiProperty({ type: Date })
  lastlogindate: Date;
}

export class MemberPreviewDto {
  @ApiProperty({ type: Number })
  seq: number;

  @ApiProperty({ type: String, maxLength: 3 })
  userType: string;

  @ApiProperty({ type: String, maxLength: 255 })
  id: string;

  @ApiProperty({ type: String, maxLength: 255 })
  name: string;

  @ApiProperty({ type: String, maxLength: 255 })
  hp: string;

  @ApiProperty({ type: Date })
  createdAt: Date;

  @ApiProperty({ type: Date })
  lastlogindate: Date;
}

export class SignInInput {
  @ApiProperty({ type: String, maxLength: 255 })
  id: string;

  @ApiProperty({ type: String, maxLength: 255 })
  password: string;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  userIp?: string;
}

export class SignOutInput {
  @ApiProperty({ type: String, maxLength: 255 })
  id: string;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  userIp?: string;
}

export class SignUpInput {
  @ApiProperty({ type: String, maxLength: 255 })
  id: string;

  @ApiProperty({ enum: ['admin', 'manager', 'member'], nullable: true })
  userType?: 'admin' | 'manager' | 'member';

  @ApiProperty({ type: String, maxLength: 255 })
  password: string;

  @ApiProperty({ type: String, maxLength: 255 })
  name: string;

  @ApiProperty({ enum: ['1', '2'], nullable: true })
  sex?: string;

  @ApiProperty({ type: String, maxLength: 255 })
  hp: string;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  email?: string;

  @ApiProperty({ type: Date })
  birthday: Date;

  @ApiProperty({ type: Boolean, default: false })
  allowNotificationsSMS: boolean;

  @ApiProperty({ type: Boolean, default: false })
  allowNotificationsEmail: boolean;
}

export class CheckPasswordInput {
  @ApiProperty({ type: Number })
  seq: number;

  @ApiProperty({ type: String, maxLength: 255 })
  currentPassword: string;
}

export class FindIdInput {
  @ApiProperty({ type: String, maxLength: 255 })
  name: string;

  @ApiProperty({ type: String, maxLength: 255 })
  hp: string;
}

export class FindPasswordInput {
  @ApiProperty({ type: String, maxLength: 255 })
  id: string;

  @ApiProperty({ type: String, maxLength: 255 })
  name: string;

  @ApiProperty({ type: String, maxLength: 255 })
  hp: string;
}

export class DeleteMemberInput {
  @ApiProperty({ type: Number })
  seq: number;
}

export class PatchMemberInput {
  @ApiProperty({ type: Number })
  seq: number;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  currentPassword?: string;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  newPassword?: string;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  email?: string;

  @ApiProperty({ type: Date, nullable: true })
  birthday?: Date;

  @ApiProperty({ type: Boolean, nullable: true })
  allowNotificationsSMS?: boolean;

  @ApiProperty({ type: Boolean, nullable: true })
  allowNotificationsEmail?: boolean;
}

export class UpdateMemberInput {
  @ApiProperty({ type: Number })
  seq: number;

  @ApiProperty({ enum: ['admin', 'manager', 'withdrawal', 'member'] })
  userType: 'admin' | 'manager' | 'withdrawal' | 'member';

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  newPassword?: string;

  @ApiProperty({ type: String, maxLength: 255 })
  name: string;

  @ApiProperty({ enum: ['male', 'female'] })
  sex: 'male' | 'female';

  @ApiProperty({ type: String, maxLength: 255 })
  hp: string;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  email?: string;

  @ApiProperty({ type: Date })
  birthday: Date;

  @ApiProperty({ type: Boolean, nullable: true })
  allowNotificationsSMS?: boolean;

  @ApiProperty({ type: Boolean, nullable: true })
  allowNotificationsEmail?: boolean;
}

export class UpdateRankInput {
  @ApiProperty({ type: Number })
  seq: number;

  @ApiProperty({ enum: ['admin', 'manager', 'withdrawal', 'member'] })
  userType: 'admin' | 'manager' | 'withdrawal' | 'member';
}

export class UpdateVisitInput {
  @ApiProperty({ type: Number })
  seq: number;
}
