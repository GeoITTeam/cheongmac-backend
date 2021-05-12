import { ApiProperty } from '@nestjs/swagger';
import { BoardEntity } from '../entities';

export class BoardPreviewDto {
  @ApiProperty({ type: Number })
  seq: number;

  @ApiProperty({ type: String, maxLength: 255 })
  subject: string;

  @ApiProperty({ type: String })
  contents: string;
}

export const toBoardPreview = (entity: BoardEntity): BoardPreviewDto => ({
  seq: entity.seq,
  subject: entity.subject,
  contents: entity.contents,
});

export const toBoardsPreview = (entities: BoardEntity[]): BoardPreviewDto[] =>
  entities.map((e) => ({
    seq: e.seq,
    subject: e.subject,
    contents: e.contents,
  }));
