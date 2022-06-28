import { ApiProperty } from '@nestjs/swagger';

export class ArtistDetailDto {
  @ApiProperty({ type: Number })
  id: number;

  @ApiProperty({ type: String, maxLength: 255 })
  name: string;

  @ApiProperty({ type: String, maxLength: 255 })
  nameEnglish: string;

  @ApiProperty({ type: String })
  description: string;

  @ApiProperty({ type: String })
  descriptionPreview: string;

  @ApiProperty({ type: String, maxLength: 255 })
  info: string;

  @ApiProperty({ type: String, maxLength: 255 })
  about: string;

  @ApiProperty({ type: String, maxLength: 255 })
  imageUrl: string;
}

export class ArtistPreviewDto {
  @ApiProperty({ type: Number })
  id: number;

  @ApiProperty({ type: String, maxLength: 255 })
  name: string;

  @ApiProperty({ type: String, maxLength: 255 })
  nameEnglish: string;

  @ApiProperty({ type: String })
  description: string;

  @ApiProperty({ type: String, maxLength: 255 })
  info: string;

  @ApiProperty({ type: String, maxLength: 255 })
  about: string;

  @ApiProperty({ type: String, maxLength: 255 })
  imageUrl: string;

  @ApiProperty({ type: String, maxLength: 255 })
  imageUrlMobile: string;
}

export class ArtistWorkPreviewDto {
  @ApiProperty({ type: Number })
  id: number;

  @ApiProperty({ type: String, maxLength: 255 })
  name: string;

  @ApiProperty({ type: String })
  description: string;

  @ApiProperty({ type: String, maxLength: 255 })
  info: string;

  @ApiProperty({ type: String, maxLength: 255 })
  location: string;

  @ApiProperty({ type: String, maxLength: 255 })
  imageUrl: string;

  @ApiProperty({ type: String, maxLength: 255 })
  imageUrlMobile: string;

  @ApiProperty({ type: Boolean })
  isMain: boolean;
}

export class ArtistWithMainDto {
  @ApiProperty({ type: Number })
  id: number;

  @ApiProperty({ type: String, maxLength: 255 })
  name: string;

  @ApiProperty({ type: String, maxLength: 255 })
  nameEnglish: string;

  @ApiProperty({ type: String })
  description: string;

  @ApiProperty({ type: String })
  descriptionPreview: string;

  @ApiProperty({ type: String, maxLength: 255 })
  info: string;

  @ApiProperty({ type: String, maxLength: 255 })
  about: string;

  @ApiProperty({ type: String, maxLength: 255 })
  imageUrl: string;

  @ApiProperty({ type: ArtistWorkPreviewDto })
  work: ArtistWorkPreviewDto;
}

export class ArtistWithWorksDto {
  @ApiProperty({ type: Number })
  id: number;

  @ApiProperty({ type: String, maxLength: 255 })
  name: string;

  @ApiProperty({ type: String, maxLength: 255 })
  nameEnglish: string;

  @ApiProperty({ type: String })
  description: string;

  @ApiProperty({ type: String })
  descriptionPreview: string;

  @ApiProperty({ type: String, maxLength: 255 })
  info: string;

  @ApiProperty({ type: String, maxLength: 255 })
  about: string;

  @ApiProperty({ type: String, maxLength: 255 })
  imageUrl: string;

  @ApiProperty({ type: [ArtistWorkPreviewDto] })
  works: ArtistWorkPreviewDto[];
}
