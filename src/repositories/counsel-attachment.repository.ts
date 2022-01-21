import { Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CounselAttachmentEntity } from '../entities';

@Injectable()
export default class CounselAttachmentRepository {
  constructor(
    @InjectRepository(CounselAttachmentEntity, 'default')
    private readonly entityRepo: Repository<CounselAttachmentEntity>,
  ) {}

  public async createAsync(entity: CounselAttachmentEntity): Promise<CounselAttachmentEntity> {
    return await this.entityRepo.save(entity);
  }

  public async findByCounselIdAsync(counselId: number): Promise<[CounselAttachmentEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        counselId,
      },
    });
  }

  public async deleteByIdAsync(id: number): Promise<void> {
    await this.entityRepo.delete({ id });
  }

  public async deleteByCounselIdAsync(counselId: number): Promise<void> {
    await this.entityRepo.delete({ counselId });
  }

  public async deleteByEntityAsync(entity: CounselAttachmentEntity): Promise<void> {
    await this.entityRepo.delete(entity);
  }
}
