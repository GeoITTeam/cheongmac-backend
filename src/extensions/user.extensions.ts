import { MemberDetailDto, MemberPreviewDto } from '../dtosOld';
import { genderFromValue, rankFromValue, UserEntity } from '../entities';

export const toUserDetail = (entity: UserEntity): MemberDetailDto => ({
  seq: entity.id,
  userType: rankFromValue(entity.rank),
  id: entity.username,
  name: entity.name,
  sex: genderFromValue(entity.gender),
  hp: entity.phoneNumber,
  email: entity.email,
  birthday: entity.birthday,
  allowNotificationsSMS: entity.receiveSms === 1,
  allowNotificationsEmail: entity.receiveEmail === 1,
  createdAt: entity.createdAt,
  lastlogindate: entity.signInedAt,
});

export const toUserPreview = (entity: UserEntity): MemberPreviewDto => ({
  seq: entity.id,
  userType: rankFromValue(entity.rank),
  id: entity.username,
  name: entity.name,
  hp: entity.phoneNumber,
  createdAt: entity.createdAt,
  lastlogindate: entity.signInedAt,
});

export const toUsersPreview = (entities: UserEntity[]): MemberPreviewDto[] => entities.map((e) => toUserPreview(e));
