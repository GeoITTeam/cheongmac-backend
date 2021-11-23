import { Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { SMSSendEntity } from '../entitiesOld';

@Injectable()
export default class SMSSendRepository {
  constructor(
    @InjectRepository(SMSSendEntity, 'old')
    private readonly entityRepo: Repository<SMSSendEntity>,
  ) {}

  public async createAsync(entity: SMSSendEntity): Promise<SMSSendEntity> {
    return await this.entityRepo.save(entity);
  }

  public async deleteBySeqAsync(seq: number): Promise<void> {
    await this.entityRepo.delete({ seq });
  }

  public async deleteByEntityAsync(entity: SMSSendEntity): Promise<void> {
    await this.entityRepo.delete(entity);
  }

  public async findBySeqAsync(seq: number): Promise<SMSSendEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        seq,
      },
    });
  }

  public async findAllAsync(): Promise<SMSSendEntity[]> {
    return await this.entityRepo.find();
  }

  public async findByDescAsync(skip?: number, take?: number): Promise<[SMSSendEntity[], number]> {
    return await this.entityRepo.findAndCount({
      order: {
        signdate: 'DESC',
      },
      skip,
      take,
    });
  }
}
