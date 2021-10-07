import DayJS from 'dayjs';
import { MemberDetailDto, MemberPreviewDto } from '../dtos';
import { MemberEntity } from '../entities';

const convertTypeFromValue = (value: string): string => {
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

export const toMemberDetail = (entity: MemberEntity): MemberDetailDto => ({
  seq: entity.seq,
  userType: convertTypeFromValue(entity.userType),
  id: entity.id,
  name: entity.name,
  sex: entity.sex,
  hp: entity.hp,
  email: entity.emailId !== '' ? `${entity.emailId}@${entity.emailDomain}` : '',
  allowNotificationsSMS: entity.chksms === '1',
  allowNotificationsEmail: entity.chkemail === '1',
  createdAt: DayJS.unix(entity.signdate).toDate(),
  lastlogindate: DayJS.unix(entity.lastlogindate).toDate(),
});

export const toMemberPreview = (entity: MemberEntity): MemberPreviewDto => ({
  seq: entity.seq,
  userType: convertTypeFromValue(entity.userType),
  id: entity.id,
  name: entity.name,
  hp: entity.hp,
  createdAt: DayJS.unix(entity.signdate).toDate(),
  lastlogindate: DayJS.unix(entity.lastlogindate).toDate(),
});

export const toMembersPreview = (entities: MemberEntity[]): MemberPreviewDto[] =>
  entities.map((e) => toMemberPreview(e));
