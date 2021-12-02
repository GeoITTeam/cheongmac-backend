import { ApiProperty } from '@nestjs/swagger';

export class BoardTempPreviewDto {
  @ApiProperty({ type: Number })
  seq: number;

  @ApiProperty({ type: String, maxLength: 255 })
  subject: string;

  @ApiProperty({ type: Date })
  createdAt: Date;

  @ApiProperty({ type: Date })
  updatedAt: Date;
}

export class BoardTempDetailDto {
  @ApiProperty({ type: Number })
  seq: number;

  @ApiProperty({ type: String, maxLength: 255 })
  subject: string;

  @ApiProperty({ type: String })
  contents: string;

  @ApiProperty({ type: Date })
  createdAt: Date;

  @ApiProperty({ type: Date })
  updatedAt: Date;
}

export class CreateBoardTempInput {
  @ApiProperty({ type: Number })
  memberSeq: number;

  @ApiProperty({ enum: ['0', '1'] })
  type: '0' | '1';

  @ApiProperty({ type: String, maxLength: 255 })
  subject: string;

  @ApiProperty({ type: String })
  contents: string;
}

export class UpdateBoardTempInput {
  @ApiProperty({ type: Number })
  seq: number;

  @ApiProperty({ type: String, maxLength: 255 })
  subject: string;

  @ApiProperty({ type: String })
  contents: string;
}

export class DeleteBoardTempInput {
  @ApiProperty({ type: Number })
  seq: number;
}
