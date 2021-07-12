import { ApiProperty } from '@nestjs/swagger';

export class AlertPreviewDto {
  @ApiProperty({ type: Number })
  seq: number;

  @ApiProperty({ enum: [0, 1] })
  type: 0 | 1;

  @ApiProperty({ type: String, maxLength: 255 })
  userName: string;

  @ApiProperty({ type: String, maxLength: 255 })
  link: string;

  @ApiProperty({ type: Boolean })
  isChecked: boolean;

  @ApiProperty({ type: Date })
  createdAt: Date;
}

export class UpdateAlertCheckInput {
  @ApiProperty({ type: Number })
  seq: number;
}
