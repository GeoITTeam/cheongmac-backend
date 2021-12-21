import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { getDirectoryFromURL, getFileNameFromURL } from '@/utils';
import BaseEntity from './base.entity';
import { ArtistEntity } from './artist.entity';

@Entity('artists_works')
export class ArtistWorkEntity extends BaseEntity {
  @Column({ name: 'artist_id', type: 'int' })
  artistId: number;

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'longtext' })
  description: string;

  @Column({ type: 'varchar', length: 255 })
  info: string;

  @Column({ type: 'varchar', length: 255 })
  location: string;

  @Column({ name: 'image_domain', type: 'varchar', length: 255 })
  imageDomain: string;

  @Column({ name: 'image_filename', type: 'varchar', length: 255 })
  imageFilename: string;

  @Column({ name: 'is_main', type: 'tinyint' })
  isMain: 0 | 1;

  @Column({ name: 'is_coming_soon', type: 'tinyint' })
  isComingSoon: 0 | 1;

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

  setComingSoon(isComingSoon: boolean): void {
    this.isComingSoon = isComingSoon ? 1 : 0;
  }

  setMain(isMain: boolean): void {
    this.isMain = isMain ? 1 : 0;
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
