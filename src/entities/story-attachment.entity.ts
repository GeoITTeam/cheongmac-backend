import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { getDirectoryFromURL, getFileNameFromURL } from '@/utils';
import BaseEntity from './base.entity';
import StoryEntity from './story.entity';

@Entity('stories_attachments')
export default class StoryAttachmentEntity extends BaseEntity {
  @ApiProperty({ type: Number })
  @Column({ name: 'story_id', type: 'int' })
  storyId: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'attachment_domain', type: 'varchar', length: 255 })
  attachmentDomain: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'attachment_filename', type: 'varchar', length: 255 })
  attachmentFilename: string;

  @ManyToOne('stories', 'attachments')
  @JoinColumn({ name: 'story_id' })
  story: StoryEntity;

  constructor(storyId: number, attachmentUrl: string) {
    super();
    this.storyId = storyId;

    if (attachmentUrl && attachmentUrl !== '') {
      this.attachmentDomain = getDirectoryFromURL(attachmentUrl);
      this.attachmentFilename = getFileNameFromURL(attachmentUrl);
    }
  }
}
