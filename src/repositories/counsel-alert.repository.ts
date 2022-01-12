import { Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CounselAlertEntity } from '../entities';

@Injectable()
export default class CounselAlertRepository {
  constructor(
    @InjectRepository(CounselAlertEntity, 'default')
    private readonly entityRepo: Repository<CounselAlertEntity>,
  ) {}

  public async createAsync(entity: CounselAlertEntity): Promise<CounselAlertEntity> {
    return await this.entityRepo.save(entity);
  }

  public async deleteByIdAsync(id: number): Promise<void> {
    await this.entityRepo.delete({ id });
  }

  public async deleteByEntityAsync(entity: CounselAlertEntity): Promise<void> {
    await this.entityRepo.delete(entity);
  }

  public async findByIdAsync(id: number): Promise<CounselAlertEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        id,
      },
    });
  }

  public async findPaginatedAsync(skip?: number, take?: number): Promise<[CounselAlertEntity[], number]> {
    return await this.entityRepo.findAndCount({
      order: {
        createdAt: 'DESC',
      },
      skip,
      take,
    });
  }

  public async updateAsync(entity: CounselAlertEntity): Promise<CounselAlertEntity> {
    return await this.entityRepo.save(entity);
  }
}
