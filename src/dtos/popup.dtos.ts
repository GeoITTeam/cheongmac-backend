import { ApiProperty } from '@nestjs/swagger';
import { PopupEntity } from '../entities';

export class PopupPreviewDto {
  @ApiProperty({ type: Number })
  seq: number;

  @ApiProperty({ type: String, maxLength: 255 })
  title: string;

  @ApiProperty({ type: String, maxLength: 255 })
  userfile: string;

  @ApiProperty({ type: String, maxLength: 255 })
  savedir: string;

  @ApiProperty({ type: String, maxLength: 255 })
  attfileLink: string;
}

export class CreatePopupInput {
  @ApiProperty({ type: String, maxLength: 255 })
  title: string;

  @ApiProperty({ type: String, maxLength: 255 })
  userfile: string;

  @ApiProperty({ type: String, maxLength: 255 })
  savedir: string;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  attfileLink?: string;
}

export const toPopupPreview = (entity: PopupEntity): PopupPreviewDto => ({
  seq: entity.seq,
  title: entity.title,
  userfile: entity.userfile,
  savedir: entity.savedir,
  attfileLink: entity.attfileLink,
});

export const toPopupsPreview = (entities: PopupEntity[]): PopupPreviewDto[] => entities.map((e) => toPopupPreview(e));
