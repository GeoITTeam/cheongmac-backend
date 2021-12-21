import { Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EntrancePowerEntity } from '../entitiesLog';

@Injectable()
export default class EntrancePowerRepository {
  constructor(
    @InjectRepository(EntrancePowerEntity, 'default')
    private readonly entityRepo: Repository<EntrancePowerEntity>,
  ) {}

  public async createAsync(entity: EntrancePowerEntity): Promise<EntrancePowerEntity> {
    return await this.entityRepo.save(entity);
  }

  public async deleteByIdAsync(id: number): Promise<void> {
    await this.entityRepo.delete({ id });
  }

  public async deleteByEntityAsync(entity: EntrancePowerEntity): Promise<void> {
    await this.entityRepo.delete(entity);
  }

  public async findByIdAsync(id: number): Promise<EntrancePowerEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        id,
      },
    });
  }

  public async findAllAsync(): Promise<EntrancePowerEntity[]> {
    return await this.entityRepo.find();
  }

  public async updateAsync(entity: EntrancePowerEntity): Promise<EntrancePowerEntity> {
    return await this.entityRepo.save(entity);
  }
}
