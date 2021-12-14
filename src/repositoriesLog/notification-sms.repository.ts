import { Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { NotificationSMSEntity } from '../entitiesLog';

@Injectable()
export default class NotificationSMSRepository {
  constructor(
    @InjectRepository(NotificationSMSEntity, 'default')
    private readonly entityRepo: Repository<NotificationSMSEntity>,
  ) {}

  public async createAsync(entity: NotificationSMSEntity): Promise<NotificationSMSEntity> {
    return await this.entityRepo.save(entity);
  }

  public async deleteByIdAsync(id: number): Promise<void> {
    await this.entityRepo.delete({ id });
  }

  public async deleteByEntityAsync(entity: NotificationSMSEntity): Promise<void> {
    await this.entityRepo.delete(entity);
  }

  public async findByIdAsync(id: number): Promise<NotificationSMSEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        id,
      },
    });
  }

  public async findAllAsync(): Promise<NotificationSMSEntity[]> {
    return await this.entityRepo.find();
  }

  public async findPaginaedAsync(skip?: number, take?: number): Promise<[NotificationSMSEntity[], number]> {
    return await this.entityRepo.findAndCount({
      order: {
        createdAt: 'DESC',
      },
      skip,
      take,
    });
  }

  public async updateAsync(entity: NotificationSMSEntity): Promise<NotificationSMSEntity> {
    return await this.entityRepo.save(entity);
  }
}
