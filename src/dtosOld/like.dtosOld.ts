import { ApiProperty } from '@nestjs/swagger';
import { BoardPreviewDto } from './board.dtosOld';

export class LikeWithBoardDto {
  @ApiProperty({ type: Number })
  seq: number;

  @ApiProperty({ type: Date })
  createdAt: Date;

  @ApiProperty({ type: BoardPreviewDto })
  board: BoardPreviewDto;
}

export class CreateLikeInput {
  @ApiProperty({ type: Number })
  userSeq: number;

  @ApiProperty({ type: Number })
  boardSeq: number;
}

export class DeleteLikeInput {
  @ApiProperty({ type: Number })
  seq: number;
}
