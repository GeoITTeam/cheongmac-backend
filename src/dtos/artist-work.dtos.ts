import { ApiProperty } from '@nestjs/swagger';
import { ArtistDetailDto } from './artist.dtos';

export class WorkDetailDto {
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

  @ApiProperty({ type: Boolean })
  isComingSoon: boolean;

  @ApiProperty({ type: ArtistDetailDto, nullable: true })
  artist?: ArtistDetailDto;
}

export class WorkPreviewDto {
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
  isComingSoon: boolean;

  @ApiProperty({ type: ArtistDetailDto, nullable: true })
  artist?: ArtistDetailDto;
}
