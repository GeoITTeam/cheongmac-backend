import { Column, Entity, OneToMany } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { getDirectoryFromURL, getFileNameFromURL } from '@/utils';
import BaseEntity from './base.entity';

export const convertOldType = (type: 1 | 2 | 3 | 4): 'notice' | 'news' | 'media' | 'contribution' => {
  if (type === 2) {
    return 'news';
  }
  if (type === 3) {
    return 'media';
  }
  if (type === 4) {
    return 'contribution';
  }

  return 'notice';
};

export const convertTypeFromValueOld = (value: 'notice' | 'contribution' | 'news' | 'media'): 1 | 2 | 3 | 4 => {
  if (value === 'news') {
    return 2;
  }
  if (value === 'media') {
    return 3;
  }
  if (value === 'contribution') {
    return 4;
  }

  return 1;
};

export const convertTypeFromValue = (value: 'notices' | 'studies' | 'media' | 'contribution'): 1 | 2 | 3 | 4 => {
  if (value === 'studies') {
    return 2;
  }
  if (value === 'media') {
    return 3;
  }
  if (value === 'contribution') {
    return 4;
  }

  return 1;
};

@Entity('stories')
export class StoryEntity extends BaseEntity {
  /** 청맥이야기 타입
   * 1: 공지사항
   * 2: 연구/학회
   * 3: 청맥뉴스
   * 4: 착한청맥
   */
  @ApiProperty({ type: Number })
  @Column({ type: 'smallint', default: 1 })
  type: 1 | 2 | 3 | 4;

  /** 각 타입별 세부 타입
   * 1: 공지 / 2: 소식 (공지사항)
   * 1: 학회 / 2: 연구 (연구/학회)
   * 1: 기사 / 2: 방송 (청맥뉴스)
   * 1: 봉사 / 2: 기부 (착한청맥)
   */
  @ApiProperty({ type: Number })
  @Column({ name: 'sub_type', type: 'smallint', default: 1 })
  subType: 1 | 2;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  title: string;

  @ApiProperty({ type: String })
  @Column({ type: 'longtext', default: '' })
  contents: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'image_thumbnail_domain', type: 'varchar', length: 255, default: '' })
  imageThumbnailDomain: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'image_thumbnail_filename', type: 'varchar', length: 255, default: '' })
  imageThumbnailFilename: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'image_thumbnail_domain_mobile', type: 'varchar', length: 255, default: '' })
  imageThumbnailDomainMobile: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'image_thumbnail_filename_mobile', type: 'varchar', length: 255, default: '' })
  imageThumbnailFilenameMobile: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'image_detail_domain', type: 'varchar', length: 255, default: '' })
  imageDetailDomain: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'image_detail_filename', type: 'varchar', length: 255, default: '' })
  imageDetailFilename: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'image_detail_caption', type: 'varchar', length: 255, default: '' })
  imageDetailCaption: string;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  hits: number;

  @ApiProperty({ type: Number })
  @Column({ name: 'is_new', type: 'tinyint', default: 0 })
  isNew: 0 | 1;

  @OneToMany('stories_attachments', 'story')
  attachments: any[];

  constructor(
    type: 1 | 2 | 3 | 4,
    subType: 1 | 2,
    title: string,
    contents: string,
    thumbnailUrl: string,
    thumbnailMobileUrl?: string,
    detailImageUrl?: string,
    detailCaption?: string,
  ) {
    super();
    this.type = type;
    this.subType = subType;
    this.title = title;
    this.contents = contents;
    this.isNew = 1;

    if (thumbnailUrl && thumbnailUrl !== '') {
      this.imageThumbnailDomain = getDirectoryFromURL(thumbnailUrl);
      this.imageThumbnailFilename = getFileNameFromURL(thumbnailUrl);
    }
    if (thumbnailMobileUrl && thumbnailMobileUrl !== '') {
      this.imageThumbnailDomainMobile = getDirectoryFromURL(thumbnailMobileUrl);
      this.imageThumbnailFilenameMobile = getFileNameFromURL(thumbnailMobileUrl);
    }
    if (detailImageUrl && detailImageUrl !== '') {
      this.imageDetailDomain = getDirectoryFromURL(detailImageUrl);
      this.imageDetailFilename = getFileNameFromURL(detailImageUrl);
    }
    if (detailCaption && detailCaption !== '') {
      this.imageDetailCaption = detailCaption;
    }
  }

  updateContents(
    type: 1 | 2 | 3 | 4,
    subType: 1 | 2,
    title: string,
    contents: string,
    thumbnailUrl: string,
    thumbnailMobileUrl?: string,
    detailImageUrl?: string,
    detailCaption?: string,
    isNew?: boolean,
  ): void {
    this.type = type;
    this.subType = subType;
    this.title = title;
    this.contents = contents;

    if (thumbnailUrl !== '') {
      this.imageThumbnailDomain = getDirectoryFromURL(thumbnailUrl);
      this.imageThumbnailFilename = getFileNameFromURL(thumbnailUrl);
    }
    if (thumbnailMobileUrl && thumbnailMobileUrl !== '') {
      this.imageThumbnailDomainMobile = getDirectoryFromURL(thumbnailMobileUrl);
      this.imageThumbnailFilenameMobile = getFileNameFromURL(thumbnailMobileUrl);
    }
    if (detailImageUrl && detailImageUrl !== '') {
      this.imageDetailDomain = getDirectoryFromURL(detailImageUrl);
      this.imageDetailFilename = getFileNameFromURL(detailImageUrl);
    }
    if (detailCaption && detailCaption !== '') {
      this.imageDetailCaption = detailCaption;
    }
    if (isNew !== undefined) {
      this.isNew = isNew ? 1 : 0;
    }
  }

  increaseHit(): void {
    this.hits += 1;
  }

  updateNewState(isNew: boolean): void {
    this.isNew = isNew ? 1 : 0;
  }
}
