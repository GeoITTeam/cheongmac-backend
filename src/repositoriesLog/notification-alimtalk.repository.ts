import { Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { NotificationAlimtalkEntity } from '../entitiesLog';

@Injectable()
export default class NotificationAlimtalkRepository {
  constructor(
    @InjectRepository(NotificationAlimtalkEntity, 'default')
    private readonly entityRepo: Repository<NotificationAlimtalkEntity>,
  ) {}

  public async createAsync(entity: NotificationAlimtalkEntity): Promise<NotificationAlimtalkEntity> {
    return await this.entityRepo.save(entity);
  }

  public async deleteByIdAsync(id: number): Promise<void> {
    await this.entityRepo.delete({ id });
  }

  public async deleteByEntityAsync(entity: NotificationAlimtalkEntity): Promise<void> {
    await this.entityRepo.delete(entity);
  }

  public async findByIdAsync(id: number): Promise<NotificationAlimtalkEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        id,
      },
    });
  }

  public async findAllAsync(): Promise<NotificationAlimtalkEntity[]> {
    return await this.entityRepo.find();
  }

  public async findPaginaedAsync(skip?: number, take?: number): Promise<[NotificationAlimtalkEntity[], number]> {
    return await this.entityRepo.findAndCount({
      order: {
        createdAt: 'DESC',
      },
      skip,
      take,
    });
  }

  public async updateAsync(entity: NotificationAlimtalkEntity): Promise<NotificationAlimtalkEntity> {
    return await this.entityRepo.save(entity);
  }
}
