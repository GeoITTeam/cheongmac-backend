import { ApiProperty } from '@nestjs/swagger';

export class CreateStoryInput {
  @ApiProperty({ type: Number })
  userId: number;

  @ApiProperty({ enum: ['notices', 'studies', 'media', 'contribution'] })
  type: 'notices' | 'studies' | 'media' | 'contribution';

  @ApiProperty({ enum: [1, 2] })
  subType: 1 | 2;

  @ApiProperty({ type: String, maxLength: 255 })
  title: string;

  @ApiProperty({ type: String })
  contents: string;

  @ApiProperty({ type: String })
  thumbnailUrl: string;

  @ApiProperty({ type: String, nullable: true })
  thumbnailMobileUrl?: string;

  @ApiProperty({ type: String, nullable: true })
  detailUrl?: string;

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

export class StoryTypeDto {
  @ApiProperty({ enum: Boolean })
  hasNew: boolean;

  @ApiProperty({ enum: ['notice', 'news', 'media', 'contribution'] })
  type?: 'notice' | 'news' | 'media' | 'contribution';
}
