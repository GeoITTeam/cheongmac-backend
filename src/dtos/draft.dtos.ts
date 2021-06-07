import { ApiProperty } from '@nestjs/swagger';

export class DraftDetailDto {
  @ApiProperty({ type: Number })
  seq: number;

  @ApiProperty({ type: String })
  contents: string;

  @ApiProperty({ type: Date })
  createdAt: Date;

  @ApiProperty({ type: Date })
  updatedAt: Date;
}

export class AutoSaveDraftInput {
  @ApiProperty({ type: Number })
  memberSeq: number;

  @ApiProperty({ enum: [0, 1] })
  type: 0 | 1;

  @ApiProperty({ type: String })
  contents: string;
}

export class CreateDraftInput {
  @ApiProperty({ type: Number })
  memberSeq: number;

  @ApiProperty({ enum: [0, 1] })
  type: 0 | 1;

  @ApiProperty({ type: String })
  contents: string;
}

export class UpdateDraftInput {
  @ApiProperty({ type: Number })
  seq: number;

  @ApiProperty({ type: String })
  contents: string;
}

export class DeleteDraftInput {
  @ApiProperty({ type: Number })
  seq: number;
}

export class DeleteDraftWithMemberInput {
  @ApiProperty({ type: Number })
  memberSeq: number;
}
