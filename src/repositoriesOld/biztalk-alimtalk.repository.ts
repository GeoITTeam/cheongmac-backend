import { Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { BizTalkAlimTalkEntity } from '../entitiesOld';

@Injectable()
export default class BizTalkAlimTalkRepository {
  constructor(
    @InjectRepository(BizTalkAlimTalkEntity, 'old')
    private readonly entityRepo: Repository<BizTalkAlimTalkEntity>,
  ) {}

  public async createAsync(entity: BizTalkAlimTalkEntity): Promise<BizTalkAlimTalkEntity> {
    return await this.entityRepo.save(entity);
  }

  public async deleteBySeqAsync(seq: number): Promise<void> {
    await this.entityRepo.delete({ seq });
  }

  public async deleteByEntityAsync(entity: BizTalkAlimTalkEntity): Promise<void> {
    await this.entityRepo.delete(entity);
  }

  public async findBySeqAsync(seq: number): Promise<BizTalkAlimTalkEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        seq,
      },
    });
  }

  public async findAllAsync(): Promise<BizTalkAlimTalkEntity[]> {
    return await this.entityRepo.find();
  }

  public async findByDescAsync(skip?: number, take?: number): Promise<[BizTalkAlimTalkEntity[], number]> {
    return await this.entityRepo.findAndCount({
      order: {
        signdate: 'DESC',
      },
      skip,
      take,
    });
  }

  public async findPaginaedAsync(skip?: number, take?: number): Promise<[BizTalkAlimTalkEntity[], number]> {
    return await this.entityRepo.findAndCount({
      skip,
      take,
    });
  }
}
