import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { getDirectoryFromURL, getFileNameFromURL } from '@/utils';
import BaseEntity from './base.entity';
import ArtistEntity from './artist.entity';

@Entity('artists_works')
export default class ArtistWorkEntity extends BaseEntity {
  @ApiProperty({ type: Number })
  @Column({ name: 'artist_id', type: 'int' })
  artistId: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255 })
  name: string;

  @ApiProperty({ type: String })
  @Column({ type: 'longtext' })
  description: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255 })
  info: string;

  @Column({ type: 'varchar', length: 255 })
  location: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'image_domain', type: 'varchar', length: 255 })
  imageDomain: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'image_filename', type: 'varchar', length: 255 })
  imageFilename: string;

  @ManyToOne('artists', 'works')
  @JoinColumn({ name: 'artist_id' })
  artist: ArtistEntity;

  constructor(artistId: number, name: string, description: string, info: string, location: string, imageUrl: string) {
    super();
    this.artistId = artistId;
    this.name = name;
    this.description = description;
    this.info = info;
    this.location = location;

    this.updateImageUrl(imageUrl);
  }

  updateInfo(description: string, info: string, location: string, imageUrl: string): void {
    this.description = description;
    this.info = info;
    this.location = location;

    this.updateImageUrl(imageUrl);
  }

  updateImageUrl(imageUrl = ''): void {
    if (imageUrl && imageUrl !== '') {
      this.imageDomain = getDirectoryFromURL(imageUrl);
      this.imageFilename = getFileNameFromURL(imageUrl);
    }
  }
}
