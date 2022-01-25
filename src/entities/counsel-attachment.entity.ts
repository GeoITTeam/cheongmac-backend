import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { getDirectoryFromURL, getFileNameFromURL } from '@/utils';
import BaseEntity from './base.entity';
import { CounselEntity } from './counsel.entity';

@Entity('counsels_attachments')
export class CounselAttachmentEntity extends BaseEntity {
  @ApiProperty({ type: Number })
  @Column({ name: 'counsel_id', type: 'int' })
  counselId: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'attachment_domain', type: 'varchar', length: 255 })
  attachmentDomain: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'attachment_blobname', type: 'varchar', length: 255 })
  attachmentBlobname: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'attachment_filename', type: 'varchar', length: 255 })
  attachmentFilename: string;

  @ApiProperty({ type: Number })
  @Column({ name: 'file_size_bytes', type: 'int' })
  fileSizeBytes: number;

  @ManyToOne('counsels', 'attachments')
  @JoinColumn({ name: 'counsel_id' })
  counsel: CounselEntity;

  constructor(counselId: number, attachmentUrl: string, fileName: string, fileSizeBytes: number) {
    super();
    this.counselId = counselId;
    this.attachmentFilename = fileName;
    this.fileSizeBytes = fileSizeBytes;

    if (attachmentUrl && attachmentUrl !== '') {
      this.attachmentDomain = getDirectoryFromURL(attachmentUrl);
      this.attachmentBlobname = getFileNameFromURL(attachmentUrl);
    }
  }
}
