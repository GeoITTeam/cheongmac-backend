import { IsPhoneNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class AlertCounselPreviewDto {
  @ApiProperty({ type: Number })
  id: number;

  /**
   * 1: 온라인 상담
   * 2: 전화 상담
   */
  @ApiProperty({ enum: [1, 2] })
  type: 1 | 2;

  @ApiProperty({ type: String, maxLength: 255 })
  userName: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @IsPhoneNumber('KR')
  userPhoneNumber: string;

  @ApiProperty({ type: Number })
  counselId: number;

  @ApiProperty({ type: Boolean })
  isChecked: boolean;

  @ApiProperty({ type: Date })
  createdAt: Date;
}

export class UpdateAlertCounselCheckInput {
  @ApiProperty({ type: Number })
  id: number;
}
