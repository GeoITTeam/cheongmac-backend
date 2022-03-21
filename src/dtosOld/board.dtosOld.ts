import { ApiProperty } from '@nestjs/swagger';

export class BoardDetailDto {
  @ApiProperty({ type: Number })
  seq: number;

  @ApiProperty({ type: String, maxLength: 255 })
  forumId: string;

  @ApiProperty({ type: Number })
  cate1: number;

  @ApiProperty({ type: String, maxLength: 255 })
  subject: string;

  @ApiProperty({ type: String, nullable: true })
  patientName?: string;

  @ApiProperty({ type: String })
  contents: string;

  @ApiProperty({ type: String })
  preview: string;

  @ApiProperty({ type: String })
  thumbnailUrl: string;

  @ApiProperty({ type: String, nullable: true })
  thumbnailMobileUrl?: string;

  @ApiProperty({ type: String, nullable: true })
  heroUrl?: string;

  @ApiProperty({ type: String, nullable: true })
  heroDescription?: string;

  @ApiProperty({ type: String, nullable: true })
  detailUrl?: string;

  @ApiProperty({ type: String, nullable: true })
  detailVideoUrl?: string;

  @ApiProperty({ type: Number, required: false })
  detailVideoPreviewTimeS?: number;

  @ApiProperty({ type: Number })
  ref: number;

  @ApiProperty({ type: Number })
  likes: number;

  @ApiProperty({ type: Boolean })
  isNew: boolean;

  @ApiProperty({ type: Boolean })
  isHero: boolean;

  @ApiProperty({ type: String, nullable: true })
  atthacmentUrl1?: string;

  @ApiProperty({ type: String, nullable: true })
  atthacmentName1?: string;

  @ApiProperty({ type: String, nullable: true })
  atthacmentUrl2?: string;

  @ApiProperty({ type: String, nullable: true })
  atthacmentName2?: string;

  @ApiProperty({ type: String, nullable: true })
  atthacmentUrl3?: string;

  @ApiProperty({ type: String, nullable: true })
  atthacmentName3?: string;

  @ApiProperty({ type: Date })
  createdAt: Date;

  @ApiProperty({ type: Date })
  updatedAt: Date;
}

export class BoardPreviewDto {
  @ApiProperty({ type: Number })
  seq: number;

  @ApiProperty({ type: String, maxLength: 255 })
  forumId: string;

  @ApiProperty({ type: Number })
  cate1: number;

  @ApiProperty({ type: String, maxLength: 255 })
  name: string;

  @ApiProperty({ type: String, maxLength: 255 })
  subject: string;

  @ApiProperty({ type: String })
  previewText: string;

  @ApiProperty({ type: String })
  thumbnailUrl: string;

  @ApiProperty({ type: String, nullable: true })
  thumbnailMobileUrl?: string;

  @ApiProperty({ type: String, nullable: true })
  heroUrl?: string;

  @ApiProperty({ type: String, nullable: true })
  detailUrl?: string;

  @ApiProperty({ type: Number })
  ref: number;

  @ApiProperty({ type: Number })
  likes: number;

  @ApiProperty({ type: Boolean })
  isNew: boolean;

  @ApiProperty({ type: Boolean })
  isHero: boolean;

  @ApiProperty({ type: Date })
  createdAt: Date;

  @ApiProperty({ type: Date })
  updatedAt: Date;
}

export class BoardHeroDto {
  @ApiProperty({ type: Number })
  seq: number;

  @ApiProperty({ type: String, maxLength: 255 })
  forumId: string;

  @ApiProperty({ type: Number })
  cate1: number;

  @ApiProperty({ type: String, maxLength: 255 })
  name: string;

  @ApiProperty({ type: String, maxLength: 255 })
  subject: string;

  @ApiProperty({ type: String })
  description: string;

  @ApiProperty({ type: String, nullable: true })
  heroUrl?: string;

  @ApiProperty({ type: String, nullable: true })
  detailVideoUrl?: string;

  @ApiProperty({ type: Number })
  detailVideoPreviewTimeS: number;

  @ApiProperty({ type: Number })
  ref: number;

  @ApiProperty({ type: Number })
  likes: number;

  @ApiProperty({ type: Date })
  createdAt: Date;

  @ApiProperty({ type: Date })
  updatedAt: Date;
}

export class CreateBoardInput {
  @ApiProperty({ type: Number })
  memberSeq: number;

  @ApiProperty({ enum: ['notice', 'contribution', 'news', 'media', 'care_postscript'] })
  forumId: 'notice' | 'contribution' | 'news' | 'media' | 'care_postscript';

  @ApiProperty({ enum: [0, 1, 2] })
  cate1: 0 | 1 | 2;

  @ApiProperty({ type: String, maxLength: 255 })
  subject: string;

  @ApiProperty({ type: String, nullable: true })
  patientName?: string;

  @ApiProperty({ type: String })
  contents: string;

  @ApiProperty({ type: String, nullable: true })
  preview?: string;

  @ApiProperty({ type: String })
  thumbnailUrl: string;

  @ApiProperty({ type: String, nullable: true })
  thumbnailMobileUrl?: string;

  @ApiProperty({ type: String, nullable: true })
  heroDescription?: string;

  @ApiProperty({ type: String, nullable: true })
  heroUrl?: string;

  @ApiProperty({ type: String, nullable: true })
  detailUrl?: string;

  @ApiProperty({ type: String, nullable: true })
  detailVideoUrl?: string;

  @ApiProperty({ type: Number, nullable: true, required: false })
  detailVideoPreviewTimeS?: number;

  @ApiProperty({ type: String, nullable: true })
  atthacmentUrl1?: string;

  @ApiProperty({ type: String, nullable: true })
  atthacmentName1?: string;

  @ApiProperty({ type: String, nullable: true })
  atthacmentUrl2?: string;

  @ApiProperty({ type: String, nullable: true })
  atthacmentName2?: string;

  @ApiProperty({ type: String, nullable: true })
  atthacmentUrl3?: string;

  @ApiProperty({ type: String, nullable: true })
  atthacmentName3?: string;

  @ApiProperty({ type: Boolean, nullable: true })
  isHero?: boolean;
}

export class UpdateBoardInput {
  @ApiProperty({ type: Number })
  seq: number;

  @ApiProperty({ enum: ['notice', 'contribution', 'news', 'media', 'care_postscript'] })
  forumId: 'notice' | 'contribution' | 'news' | 'media' | 'care_postscript';

  @ApiProperty({ enum: [0, 1, 2] })
  cate1: 0 | 1 | 2;

  @ApiProperty({ type: String, maxLength: 255 })
  subject: string;

  @ApiProperty({ type: String })
  contents: string;

  @ApiProperty({ type: String, nullable: true })
  patientName?: string;

  @ApiProperty({ type: String, nullable: true })
  preview?: string;

  @ApiProperty({ type: String })
  thumbnailUrl: string;

  @ApiProperty({ type: String, nullable: true })
  thumbnailMobileUrl?: string;

  @ApiProperty({ type: String, nullable: true })
  heroDescription?: string;

  @ApiProperty({ type: String, nullable: true })
  heroUrl?: string;

  @ApiProperty({ type: String, nullable: true })
  detailUrl?: string;

  @ApiProperty({ type: String, nullable: true })
  detailVideoUrl?: string;

  @ApiProperty({ type: Number, nullable: true, required: false })
  detailVideoPreviewTimeS?: number;

  @ApiProperty({ type: Boolean, nullable: true })
  isNew?: boolean;

  @ApiProperty({ type: Boolean, nullable: true })
  isHero?: boolean;
}

export class UpdateBoardLikesInput {
  @ApiProperty({ enum: ['increase', 'decrease'] })
  type: 'increase' | 'decrease';

  @ApiProperty({ type: Number, required: false, nullable: true })
  memberSeq?: number;

  @ApiProperty({ type: Number })
  boardSeq: number;
}

export class IncreaseBoardHitInput {
  @ApiProperty({ type: Number })
  seq: number;
}

export class DeleteBoardInput {
  @ApiProperty({ type: Number })
  seq: number;
}
