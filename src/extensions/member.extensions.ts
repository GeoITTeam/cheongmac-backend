import DayJS from 'dayjs';
import { MemberDetailDto, MemberPreviewDto } from '../dtos';
import { MemberEntity } from '../entitiesOld';

export const userTypeFromValueOld = (value: string): string => {
  if (value === '1') {
    return 'admin';
  }
  if (value === '2') {
    return 'manager';
  }
  if (value === '8') {
    return 'withdrawal';
  }

  return 'user';
};

export const valueFromUserTypeOld = (userType: string): string => {
  if (userType === 'admin') {
    return '1';
  }
  if (userType === 'manager') {
    return '2';
  }
  if (userType === 'withdrawal') {
    return '8';
  }

  return '9';
};

export const rankFromValue = (value: 0 | 1 | 2 | 3): 'withdrawal' | 'admin' | 'manager' | 'user' => {
  if (value === 0) {
    return 'withdrawal';
  }
  if (value === 1) {
    return 'admin';
  }
  if (value === 2) {
    return 'manager';
  }

  return 'user';
};

export const valueFromRank = (userType: 'withdrawal' | 'admin' | 'manager' | 'user'): 0 | 1 | 2 | 3 => {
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

export const toMemberDetail = (entity: MemberEntity): MemberDetailDto => ({
  seq: entity.seq,
  userType: userTypeFromValueOld(entity.userType),
  id: entity.id,
  name: entity.name,
  sex: entity.sex,
  hp: entity.hp,
  email: entity.emailId !== '' ? `${entity.emailId}@${entity.emailDomain}` : '',
  birthday: entity.birthday !== '' ? DayJS(entity.birthday).toDate() : new Date(0, 0),
  allowNotificationsSMS: entity.chksms === '1',
  allowNotificationsEmail: entity.chkemail === '1',
  createdAt: DayJS.unix(entity.signdate).toDate(),
  lastlogindate: DayJS.unix(entity.lastlogindate).toDate(),
});

export const toMemberPreview = (entity: MemberEntity): MemberPreviewDto => ({
  seq: entity.seq,
  userType: userTypeFromValueOld(entity.userType),
  id: entity.id,
  name: entity.name,
  hp: entity.hp,
  createdAt: DayJS.unix(entity.signdate).toDate(),
  lastlogindate: DayJS.unix(entity.lastlogindate).toDate(),
});

export const toMembersPreview = (entities: MemberEntity[]): MemberPreviewDto[] =>
  entities.map((e) => toMemberPreview(e));
