import { Column, Entity, OneToMany } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { getDirectoryFromURL, getFileNameFromURL } from '@/utils';
import BaseEntity from './base.entity';

@Entity('reviews')
export class ReviewEntity extends BaseEntity {
  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  title: string;

  @ApiProperty({ type: String })
  @Column({ type: 'longtext', default: '' })
  contents: string;

  @ApiProperty({ type: String })
  @Column({ type: 'longtext', default: '' })
  preview: string;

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
  @Column({ name: 'video_detail_domain', type: 'varchar', length: 255, default: '' })
  videoDetailDomain: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'video_detail_filename', type: 'varchar', length: 255, default: '' })
  videoDetailFilename: string;

  @ApiProperty({ type: Number })
  @Column({ name: 'video_preview_time_s', type: 'int', default: 0 })
  detailVideoPreviewTimeS: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'image_hero_domain', type: 'varchar', length: 255, default: '' })
  imageHeroDomain: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'image_hero_filename', type: 'varchar', length: 255, default: '' })
  imageHeroFilename: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'hero_description', type: 'varchar', length: 255, default: '' })
  heroDescription: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'patient_info', type: 'varchar', length: 255, default: '' })
  patientInfo: string;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  hits: number;

  @ApiProperty({ type: Number })
  @Column({ name: 'likes_count', type: 'int', default: 0 })
  likesCount: number;

  @ApiProperty({ type: Number })
  @Column({ name: 'is_hero', type: 'tinyint', default: 0 })
  isHero: 0 | 1;

  @OneToMany('reviews_likes', 'review')
  likes: any[];

  constructor(
    title: string,
    contents: string,
    preview: string,
    patientInfo: string,
    isHero: boolean,
    thumbnailUrl: string,
    thumbnailMobileUrl?: string,
    detailImageUrl?: string,
    detailVideoUrl?: string,
    detailVideoPreviewTimeS?: number,
    heroImageUrl?: string,
    heroDescription?: string,
    hits?: number,
    likesCount?: number,
    signdate?: Date,
    uptodate?: Date,
  ) {
    super();
    this.title = title;
    this.contents = contents;
    this.preview = preview;
    this.patientInfo = patientInfo;
    this.isHero = isHero ? 1 : 0;

    if (hits) {
      this.hits = hits;
    }
    if (likesCount) {
      this.likesCount = likesCount;
    }
    if (signdate) {
      this.createdAt = signdate;
    }
    if (uptodate) {
      this.updatedAt = uptodate;
    }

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
    if (detailVideoUrl && detailVideoUrl !== '') {
      this.videoDetailDomain = getDirectoryFromURL(detailVideoUrl);
      this.videoDetailFilename = getFileNameFromURL(detailVideoUrl);
    }
    if (detailVideoPreviewTimeS) {
      this.detailVideoPreviewTimeS = detailVideoPreviewTimeS;
    }
    if (heroImageUrl && heroImageUrl !== '') {
      this.imageHeroDomain = getDirectoryFromURL(heroImageUrl);
      this.imageHeroFilename = getFileNameFromURL(heroImageUrl);
    }
    if (heroDescription && heroDescription !== '') {
      this.heroDescription = heroDescription;
    }
  }

  updateContents(
    title: string,
    contents: string,
    preview: string,
    patientInfo: string,
    thumbnailUrl: string,
    thumbnailMobileUrl?: string,
    detailImageUrl?: string,
    detailVideoUrl?: string,
    detailVideoPreviewTimeS?: number,
    heroImageUrl?: string,
    heroDescription?: string,
    isHero?: boolean,
  ): void {
    this.title = title;
    this.contents = contents;
    this.preview = preview;
    this.patientInfo = patientInfo;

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
    if (detailVideoUrl && detailVideoUrl !== '') {
      this.videoDetailDomain = getDirectoryFromURL(detailVideoUrl);
      this.videoDetailFilename = getFileNameFromURL(detailVideoUrl);
    }
    this.detailVideoPreviewTimeS = detailVideoPreviewTimeS || 0;
    if (heroImageUrl && heroImageUrl !== '') {
      this.imageHeroDomain = getDirectoryFromURL(heroImageUrl);
      this.imageHeroFilename = getFileNameFromURL(heroImageUrl);
    }
    if (heroDescription && heroDescription !== '') {
      this.heroDescription = heroDescription;
    }
    if (isHero !== undefined) {
      this.isHero = isHero ? 1 : 0;
    }
  }

  increaseHit(): void {
    this.hits += 1;
  }

  updateLikes(type: 'increase' | 'decrease'): void {
    if (type === 'increase') {
      this.likesCount += 1;
    }
    if (type === 'decrease') {
      this.likesCount -= 1;
    }
  }

  updateHero(isHero: boolean): void {
    this.isHero = isHero ? 1 : 0;
  }
}
