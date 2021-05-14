import { ApiProperty } from '@nestjs/swagger';
import { MemLoginEntity } from '../entities';

export class MemLoginPreviewDto {
  @ApiProperty({ type: Number })
  seq: number;

  @ApiProperty({ type: Number })
  connDate: number;

  @ApiProperty({ type: String, maxLength: 255 })
  connIP: string;

  @ApiProperty({ type: String, maxLength: 255 })
  connReferer: string;
}

export const toMemLoginPreview = (entity: MemLoginEntity): MemLoginPreviewDto => ({
  seq: entity.seq,
  connDate: entity.connDate,
  connIP: entity.connIP,
  connReferer: entity.connReferer,
});

export const toMemLoginsPreview = (entities: MemLoginEntity[]): MemLoginPreviewDto[] =>
  entities.map((e) => toMemLoginPreview(e));
