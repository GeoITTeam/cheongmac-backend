import { Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { TelLineEntity } from '../entitiesOld';

@Injectable()
export default class TelLineRepository {
  constructor(
    @InjectRepository(TelLineEntity, 'old')
    private readonly entityRepo: Repository<TelLineEntity>,
  ) {}

  public async createAsync(entity: TelLineEntity): Promise<TelLineEntity> {
    return await this.entityRepo.save(entity);
  }

  public async clearAsync(): Promise<void> {
    await this.entityRepo.clear();
  }

  public async deleteBySeqAsync(seq: number): Promise<void> {
    await this.entityRepo.delete({ seq });
  }

  public async deleteByEntityAsync(entity: TelLineEntity): Promise<void> {
    await this.entityRepo.delete(entity);
  }

  public async findBySeqAsync(seq: number): Promise<TelLineEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        seq,
      },
    });
  }

  public async findAllAsync(): Promise<TelLineEntity[]> {
    return await this.entityRepo.find();
  }

  public async findByOnlineAsync(): Promise<TelLineEntity[]> {
    return await this.entityRepo.find({
      where: {
        receiveOnline: 1,
      },
    });
  }

  public async findByTelAsync(): Promise<TelLineEntity[]> {
    return await this.entityRepo.find({
      where: {
        receiveTel: 1,
      },
    });
  }
}
