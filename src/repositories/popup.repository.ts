import { Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { PopupEntity } from '../entities';

@Injectable()
export default class PopupRepository {
  constructor(
    @InjectRepository(PopupEntity, 'default')
    private readonly entityRepo: Repository<PopupEntity>,
  ) {}

  public async createAsync(entity: PopupEntity): Promise<PopupEntity> {
    return await this.entityRepo.save(entity);
  }

  public async deleteByIdAsync(id: number): Promise<void> {
    await this.entityRepo.delete({ id });
  }

  public async deleteByEntityAsync(entity: PopupEntity): Promise<void> {
    await this.entityRepo.delete(entity);
  }

  public async findByIdAsync(id: number): Promise<PopupEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        id,
      },
    });
  }

  public async findAllAsync(): Promise<PopupEntity[]> {
    return await this.entityRepo.find();
  }

  public async findPaginaedAsync(skip?: number, take?: number): Promise<[PopupEntity[], number]> {
    return await this.entityRepo.findAndCount({
      order: {
        createdAt: 'DESC',
      },
      skip,
      take,
    });
  }

  public async findActiveAsync(): Promise<PopupEntity[]> {
    return await this.entityRepo.find({
      where: {
        isActive: 1,
      },
      order: {
        createdAt: 'DESC',
      },
    });
  }

  public async updateAsync(entity: PopupEntity): Promise<PopupEntity> {
    return await this.entityRepo.save(entity);
  }
}
