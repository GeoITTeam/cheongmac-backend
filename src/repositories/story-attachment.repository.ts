import { Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { StoryAttachmentEntity } from '../entities';

@Injectable()
export default class StoryAttachmentRepository {
  constructor(
    @InjectRepository(StoryAttachmentEntity, 'default')
    private readonly entityRepo: Repository<StoryAttachmentEntity>,
  ) {}

  public async createAsync(entity: StoryAttachmentEntity): Promise<StoryAttachmentEntity> {
    return await this.entityRepo.save(entity);
  }

  public async findByBlobNameAsync(blobName: string): Promise<StoryAttachmentEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        attachmentFilename: blobName,
      },
    });
  }

  public async findByStoryIdAsync(storyId: number): Promise<[StoryAttachmentEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        storyId,
      },
    });
  }

  public async deleteByIdAsync(id: number): Promise<void> {
    await this.entityRepo.delete({ id });
  }

  public async deleteByStoryIdAsync(storyId: number): Promise<void> {
    await this.entityRepo.delete({ storyId });
  }

  public async deleteByBlobNameAsync(blobName: string): Promise<void> {
    await this.entityRepo.delete({ attachmentFilename: blobName });
  }

  public async deleteByEntityAsync(entity: StoryAttachmentEntity): Promise<void> {
    await this.entityRepo.delete(entity);
  }
}
