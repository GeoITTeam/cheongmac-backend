import { ApiProperty } from '@nestjs/swagger';

export class PopupPreviewDto {
  @ApiProperty({ type: Number })
  seq: number;

  @ApiProperty({ type: String, maxLength: 255 })
  title: string;

  @ApiProperty({ type: String, maxLength: 255 })
  userfile: string;

  @ApiProperty({ type: String, maxLength: 255 })
  savedir: string;

  @ApiProperty({ type: String, maxLength: 255 })
  attfileLink: string;

  @ApiProperty({ type: Boolean })
  isActive: boolean;

  @ApiProperty({ type: Date })
  updatedAt: Date;
}

export class CreatePopupInput {
  @ApiProperty({ type: String, maxLength: 255 })
  title: string;

  @ApiProperty({ type: String, maxLength: 255 })
  userfile: string;

  @ApiProperty({ type: String, maxLength: 255 })
  savedir: string;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  attfileLink?: string;
}
