import { ApiProperty } from '@nestjs/swagger';

export class PopupDetailDto {
  @ApiProperty({ type: Number })
  seq: number;

  @ApiProperty({ type: String, maxLength: 255 })
  title: string;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  subject?: string;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  subSubject?: string;

  @ApiProperty({ type: String })
  imageUrl: string;

  @ApiProperty({ type: String, maxLength: 255 })
  attfileLink: string;

  @ApiProperty({ type: Boolean })
  isActive: boolean;

  @ApiProperty({ type: Number })
  slidetime: number;
}

export class PopupPreviewDto {
  @ApiProperty({ type: Number })
  seq: number;

  @ApiProperty({ type: String, maxLength: 255 })
  title: string;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  subject?: string;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  subSubject?: string;

  @ApiProperty({ type: String })
  imageUrl: string;

  @ApiProperty({ type: String, maxLength: 255 })
  attfileLink: string;

  @ApiProperty({ type: Boolean })
  isActive: boolean;

  @ApiProperty({ type: Number })
  slidetime: number;

  @ApiProperty({ type: Date })
  updatedAt: Date;
}

export class CreatePopupInput {
  @ApiProperty({ type: String, maxLength: 255 })
  title: string;

  @ApiProperty({ type: String, maxLength: 255, nullable: true, required: false })
  subject?: string;

  @ApiProperty({ type: String, maxLength: 255, nullable: true, required: false })
  subSubject?: string;

  @ApiProperty({ type: String })
  imageUrl: string;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  attfileLink?: string;

  @ApiProperty({ type: Number })
  slidetime?: number;
}

export class DeletePopupInput {
  @ApiProperty({ type: Number })
  seq: number;
}

export class UpdatePopupInput {
  @ApiProperty({ type: Number })
  seq: number;

  @ApiProperty({ type: String, maxLength: 255 })
  title: string;

  @ApiProperty({ type: String, maxLength: 255, nullable: true, required: false })
  subject?: string;

  @ApiProperty({ type: String, maxLength: 255, nullable: true, required: false })
  subSubject?: string;

  @ApiProperty({ type: String })
  imageUrl: string;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  attfileLink?: string;

  @ApiProperty({ type: Number })
  slidetime: number;
}

export class UpdatePopupActiveInput {
  @ApiProperty({ type: Number })
  seq: number;

  @ApiProperty({ type: Boolean })
  isActive: boolean;
}
