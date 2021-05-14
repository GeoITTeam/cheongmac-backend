import { ApiProperty } from '@nestjs/swagger';
import { SMSSendEntity } from '../entities';

export class SentSMSPreviewDto {
  @ApiProperty({ type: Number })
  seq: number;

  @ApiProperty({ type: String, maxLength: 255 })
  sendUserName: string;

  @ApiProperty({ type: String, maxLength: 255 })
  revUserName: string;

  @ApiProperty({ type: String, maxLength: 255 })
  smsTo: string;

  @ApiProperty({ type: String, maxLength: 255 })
  smsFrom: string;

  @ApiProperty({ type: String, maxLength: 255 })
  msg: string;
}

export const toSentSMSPreview = (entity: SMSSendEntity): SentSMSPreviewDto => ({
  seq: entity.seq,
  sendUserName: entity.sendUserName,
  revUserName: entity.revUserName,
  smsTo: entity.smsTo,
  smsFrom: entity.smsFrom,
  msg: entity.msg,
});

export const toSentSMSsPreview = (entities: SMSSendEntity[]): SentSMSPreviewDto[] =>
  entities.map((e) => toSentSMSPreview(e));
