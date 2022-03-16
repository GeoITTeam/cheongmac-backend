import { Column, Entity } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { getDirectoryFromURL, getFileNameFromURL } from '@/utils';
import BaseEntity from './base.entity';

@Entity('popups')
export class PopupEntity extends BaseEntity {
  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  title: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  subject: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'sub_subject', type: 'varchar', length: 255, default: '' })
  subSubject: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'image_domain', type: 'varchar', length: 255, default: '' })
  imageDomain: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'image_filename', type: 'varchar', length: 255, default: '' })
  imageFilename: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  link: string;

  @ApiProperty({ type: Number })
  @Column({ name: 'is_active', type: 'tinyint', default: 0 })
  isActive: 0 | 1;

  @ApiProperty({ type: Number })
  @Column({ name: 'slide_time', type: 'int', default: 4000 })
  slidetime: number;

  constructor(title: string, subject?: string, subSubject?: string, imageUrl = '', link = '', slidetime = 4000) {
    super();
    this.title = title;
    this.link = link;
    this.isActive = 1;
    this.slidetime = slidetime;

    this.setSubject(subject);
    this.setSubSubject(subSubject);
    this.updateImageUrl(imageUrl);
  }

  updateInfo(
    title: string,
    imageUrl: string,
    slidetime: number,
    subject?: string,
    subSubject?: string,
    link = '',
  ): void {
    this.title = title;
    this.link = link;
    this.slidetime = slidetime;

    this.setSubject(subject);
    this.setSubSubject(subSubject);
    this.updateImageUrl(imageUrl);
  }

  updateActive(isActive: boolean): void {
    this.isActive = isActive ? 1 : 0;
  }

  updateImageUrl(imageUrl = ''): void {
    if (imageUrl && imageUrl !== '') {
      this.imageDomain = getDirectoryFromURL(imageUrl);
      this.imageFilename = getFileNameFromURL(imageUrl);
    }
  }

  setSubject(subject?: string): void {
    if (subject && subject !== '') {
      this.subject = subject;
    }
  }

  setSubSubject(subSubject?: string): void {
    if (subSubject && subSubject !== '') {
      this.subSubject = subSubject;
    }
  }
}
