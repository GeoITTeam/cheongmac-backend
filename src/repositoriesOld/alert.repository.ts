import { Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { AlertEntity } from '../entitiesOld';

@Injectable()
export default class AlertRepository {
  constructor(
    @InjectRepository(AlertEntity, 'old')
    private readonly entityRepo: Repository<AlertEntity>,
  ) {}

  public async createAsync(entity: AlertEntity): Promise<AlertEntity> {
    return await this.entityRepo.save(entity);
  }

  public async deleteBySeqAsync(seq: number): Promise<void> {
    await this.entityRepo.delete({ seq });
  }

  public async deleteByEntityAsync(entity: AlertEntity): Promise<void> {
    await this.entityRepo.delete(entity);
  }

  public async findBySeqAsync(seq: number): Promise<AlertEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        seq,
      },
    });
  }

  public async findByDescAsync(skip?: number, take?: number): Promise<[AlertEntity[], number]> {
    return await this.entityRepo.findAndCount({
      order: {
        signdate: 'DESC',
      },
      skip,
      take,
    });
  }

  public async findPaginaedAsync(skip?: number, take?: number): Promise<[AlertEntity[], number]> {
    return await this.entityRepo.findAndCount({
      skip,
      take,
    });
  }

  public async updateAsync(entity: AlertEntity): Promise<AlertEntity> {
    return await this.entityRepo.save(entity);
  }
}
