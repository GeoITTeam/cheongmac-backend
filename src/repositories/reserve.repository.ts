import { Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ReserveEntity } from '../entities';

@Injectable()
export default class ReserveRepository {
  constructor(
    @InjectRepository(ReserveEntity)
    private readonly entityRepo: Repository<ReserveEntity>,
  ) {}

  public async createAsync(entity: ReserveEntity): Promise<ReserveEntity> {
    return await this.entityRepo.save(entity);
  }

  public async deleteBySeqAsync(seq: number): Promise<void> {
    await this.entityRepo.delete({ seq });
  }

  public async deleteByEntityAsync(entity: ReserveEntity): Promise<void> {
    await this.entityRepo.delete(entity);
  }

  public async findBySeqAsync(seq: number): Promise<ReserveEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        seq,
      },
    });
  }

  public async findByUidAsync(uid: string): Promise<ReserveEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        uid,
      },
    });
  }

  public async findAllAsync(): Promise<ReserveEntity[]> {
    return await this.entityRepo.find();
  }

  public async findPaginatedAsync(skip?: number, take?: number): Promise<[ReserveEntity[], number]> {
    return await this.entityRepo.findAndCount({
      order: {
        signdate: 'DESC',
      },
      skip,
      take,
    });
  }

  public async updateAsync(entity: ReserveEntity): Promise<ReserveEntity> {
    return await this.entityRepo.save(entity);
  }
}
