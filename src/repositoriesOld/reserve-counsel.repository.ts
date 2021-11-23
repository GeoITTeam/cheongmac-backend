import { Like, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ReserveCounselEntity } from '../entitiesOld';

@Injectable()
export default class ReserveCounselRepository {
  constructor(
    @InjectRepository(ReserveCounselEntity, 'old')
    private readonly entityRepo: Repository<ReserveCounselEntity>,
  ) {}

  public async createAsync(entity: ReserveCounselEntity): Promise<ReserveCounselEntity> {
    return await this.entityRepo.save(entity);
  }

  public async deleteBySeqAsync(seq: number): Promise<void> {
    await this.entityRepo.delete({ seq });
  }

  public async deleteByUidAsync(uid: string): Promise<void> {
    await this.entityRepo.delete({ uid });
  }

  public async deleteByEntityAsync(entity: ReserveCounselEntity): Promise<void> {
    await this.entityRepo.delete(entity);
  }

  public async findBySeqAsync(seq: number): Promise<ReserveCounselEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        seq,
      },
    });
  }

  public async findByUidAsync(uid: string): Promise<ReserveCounselEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        uid,
      },
    });
  }

  public async findAllAsync(): Promise<ReserveCounselEntity[]> {
    return await this.entityRepo.find();
  }

  public async findMulitpleByUidAsync(uid: string): Promise<ReserveCounselEntity[]> {
    return await this.entityRepo.find({
      where: {
        uid,
      },
    });
  }

  public async findContainsByContentsAsync(
    query: string,
    skip?: number,
    take?: number,
  ): Promise<[ReserveCounselEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: [{ contents: Like(`%${query}%`) }],
      order: {
        signdate: 'DESC',
      },
      skip,
      take,
    });
  }

  public async updateAsync(entity: ReserveCounselEntity): Promise<ReserveCounselEntity> {
    return await this.entityRepo.save(entity);
  }
}
