import { Column, Entity, OneToMany } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { getDirectoryFromURL, getFileNameFromURL } from '@/utils';
import BaseEntity from './base.entity';

@Entity('artists')
export class ArtistEntity extends BaseEntity {
  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255 })
  name: string;

  @ApiProperty({ type: String, maxLength: 255, default: '' })
  @Column({ name: 'name_english', type: 'varchar', length: 255, default: '' })
  nameEnglish: string;

  @ApiProperty({ type: String })
  @Column({ type: 'longtext' })
  description: string;

  @Column({ name: 'description_preview', type: 'longtext' })
  descriptionPreview: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255 })
  info: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255 })
  about: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'image_domain', type: 'varchar', length: 255 })
  imageDomain: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'image_filename', type: 'varchar', length: 255 })
  imageFilename: string;

  @OneToMany('artists_works', 'artist')
  works: any[];

  constructor(
    name: string,
    description: string,
    info: string,
    about: string,
    imageUrl: string,
    descriptionPreview?: string,
  ) {
    super();
    this.name = name;
    this.description = description;
    this.info = info;
    this.about = about;
    this.descriptionPreview = descriptionPreview || '';

    this.updateImageUrl(imageUrl);
  }

  updateInfo(description: string, info: string, about: string, imageUrl: string, descriptionPreview?: string): void {
    this.description = description;
    this.info = info;
    this.about = about;
    this.descriptionPreview = descriptionPreview || '';

    this.updateImageUrl(imageUrl);
  }

  updateImageUrl(imageUrl = ''): void {
    if (imageUrl && imageUrl !== '') {
      this.imageDomain = getDirectoryFromURL(imageUrl);
      this.imageFilename = getFileNameFromURL(imageUrl);
    }
  }
}
