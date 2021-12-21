import { Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EntranceEntity } from '../entitiesLog';

@Injectable()
export default class EntranceRepository {
  constructor(
    @InjectRepository(EntranceEntity, 'default')
    private readonly entityRepo: Repository<EntranceEntity>,
  ) {}

  public async createAsync(entity: EntranceEntity): Promise<EntranceEntity> {
    return await this.entityRepo.save(entity);
  }

  public async deleteByIdAsync(id: number): Promise<void> {
    await this.entityRepo.delete({ id });
  }

  public async deleteByEntityAsync(entity: EntranceEntity): Promise<void> {
    await this.entityRepo.delete(entity);
  }

  public async findByIdAsync(id: number): Promise<EntranceEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        id,
      },
    });
  }

  public async findAllAsync(): Promise<EntranceEntity[]> {
    return await this.entityRepo.find();
  }

  public async updateAsync(entity: EntranceEntity): Promise<EntranceEntity> {
    return await this.entityRepo.save(entity);
  }
}
