import { ApiProperty } from '@nestjs/swagger';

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
