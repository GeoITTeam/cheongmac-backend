import DayJS from 'dayjs';
import { userTypeFromValueOld } from '@/utils';
import { MemberDetailDto, MemberPreviewDto } from '../dtosOld';
import { MemberEntity } from '../entitiesOld';

export const toMemberDetail = (entity: MemberEntity): MemberDetailDto => ({
  seq: entity.seq,
  userType: userTypeFromValueOld(entity.userType),
  id: entity.id,
  name: entity.name,
  sex: entity.sex === '2' ? 'female' : 'male',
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
