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

export class DeleteReserveCounselInput {
  @ApiProperty({ type: Number })
  seq: number;
}
