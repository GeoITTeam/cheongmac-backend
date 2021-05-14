import { ApiProperty } from '@nestjs/swagger';
import { ReserveEntity } from '../entities';

export class ReservePreviewDto {
  @ApiProperty({ type: Number })
  seq: number;

  @ApiProperty({ type: String, maxLength: 255 })
  subject: string;

  @ApiProperty({ type: String, maxLength: 255 })
  userName: string;

  @ApiProperty({ type: String })
  contents: string;
}

export const toReservePreview = (entity: ReserveEntity): ReservePreviewDto => ({
  seq: entity.seq,
  subject: entity.subject,
  userName: entity.userName,
  contents: entity.contents,
});

export const toReservesPreview = (entities: ReserveEntity[]): ReservePreviewDto[] =>
  entities.map((e) => toReservePreview(e));
