import { ApiProperty } from '@nestjs/swagger';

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
