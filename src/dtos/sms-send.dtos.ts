import { ApiProperty } from '@nestjs/swagger';

export class SentSMSPreviewDto {
  @ApiProperty({ type: Number })
  seq: number;

  @ApiProperty({ type: String, maxLength: 255 })
  sendUserName: string;

  @ApiProperty({ type: String, maxLength: 255 })
  revUserName: string;

  @ApiProperty({ type: String, maxLength: 255 })
  smsTo: string;

  @ApiProperty({ type: String, maxLength: 255 })
  smsFrom: string;

  @ApiProperty({ type: String, maxLength: 255 })
  msg: string;

  @ApiProperty({ type: Date })
  createdAt: Date;
}
