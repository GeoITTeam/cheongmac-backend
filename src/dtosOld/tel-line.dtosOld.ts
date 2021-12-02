import { ApiProperty } from '@nestjs/swagger';

export class TelLinePreviewDto {
  @ApiProperty({ type: Number })
  seq: number;

  @ApiProperty({ type: String, maxLength: 255 })
  name: string;

  @ApiProperty({ type: String, maxLength: 255 })
  tel: string;

  @ApiProperty({ type: Boolean })
  receiveOnline: boolean;

  @ApiProperty({ type: Boolean })
  receiveTel: boolean;
}

export class TelLineInfo {
  @ApiProperty({ type: String, maxLength: 255 })
  name: string;

  @ApiProperty({ type: String, maxLength: 255 })
  tel: string;

  @ApiProperty({ type: Boolean })
  receiveOnline: boolean;

  @ApiProperty({ type: Boolean })
  receiveTel: boolean;
}

export class UpdateTelLinesInput {
  @ApiProperty({ type: [TelLineInfo] })
  lines: TelLineInfo[];
}
