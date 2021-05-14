import DayJS from 'dayjs';
import { MemberPreviewDto } from '../dtos';
import { MemberEntity } from '../entities';

const convertTypeFromValue = (value: string): string => {
  if (value === '1') {
    return 'Admin';
  }
  if (value === '2') {
    return 'Manager';
  }
  if (value === '8') {
    return 'Withdrawal';
  }

  return 'User';
};

export const toMemberPreview = (entity: MemberEntity): MemberPreviewDto => ({
  seq: entity.seq,
  userCode: entity.userCode,
  userType: convertTypeFromValue(entity.userType),
  id: entity.id,
  name: entity.name,
  hp: entity.hp,
  createdAt: DayJS.unix(entity.signdate).toDate(),
  lastlogindate: DayJS.unix(entity.lastlogindate).toDate(),
});

export const toMembersPreview = (entities: MemberEntity[]): MemberPreviewDto[] =>
  entities.map((e) => toMemberPreview(e));
