import { ApiProperty } from '@nestjs/swagger';

export class ReserveCounselPreviewDto {
  @ApiProperty({ type: Number })
  seq: number;

  @ApiProperty({ type: String })
  contents: string;

  @ApiProperty({ type: String, maxLength: 255 })
  adminName: string;

  @ApiProperty({ type: Date })
  createdAt: Date;
}

export class CreateReserveCounselInput {
  @ApiProperty({ type: String, maxLength: 255 })
  uid: string;

  @ApiProperty({ type: String })
  contents: string;

  @ApiProperty({ type: Number })
  adminSeq: number;
}

export class UpdateReserveCounselInput {
  @ApiProperty({ type: Number })
  seq: number;

  @ApiProperty({ type: String })
  contents: string;
}

export class DeleteReserveCounselInput {
  @ApiProperty({ type: Number })
  seq: number;
}
