import { ApiProperty } from '@nestjs/swagger';
import { MemberEntity } from '../entities';

export class MemberPreviewDto {
  @ApiProperty({ type: Number })
  seq: number;

  @ApiProperty({ type: String, maxLength: 255 })
  userCode: string;

  @ApiProperty({ type: String, maxLength: 3 })
  userType: string;

  @ApiProperty({ type: String, maxLength: 255 })
  id: string;

  @ApiProperty({ type: String, maxLength: 255 })
  name: string;

  @ApiProperty({ type: String, maxLength: 255 })
  hp: string;

  @ApiProperty({ type: Number })
  signdate: number;

  @ApiProperty({ type: Number })
  lastlogindate: number;
}

export class SignInInput {
  @ApiProperty({ type: String, maxLength: 255 })
  id: string;

  @ApiProperty({ type: String, maxLength: 255 })
  passwd: string;
}

export class UpdateVisitInput {
  @ApiProperty({ type: String, maxLength: 255 })
  id: string;
}

export const toMemberPreview = (entity: MemberEntity): MemberPreviewDto => ({
  seq: entity.seq,
  userCode: entity.userCode,
  userType: entity.userType,
  id: entity.id,
  name: entity.name,
  hp: entity.hp,
  signdate: entity.signdate,
  lastlogindate: entity.lastlogindate,
});

export const toMembersPreview = (entities: MemberEntity[]): MemberPreviewDto[] =>
  entities.map((e) => toMemberPreview(e));
