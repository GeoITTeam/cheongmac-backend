import { Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { BoardTempEntity } from '../entitiesOld';

@Injectable()
export default class BoardTempRepository {
  constructor(
    @InjectRepository(BoardTempEntity, 'old')
    private readonly entityRepo: Repository<BoardTempEntity>,
  ) {}

  public async createAsync(entity: BoardTempEntity): Promise<BoardTempEntity> {
    return await this.entityRepo.save(entity);
  }

  public async deleteBySeqAsync(seq: number): Promise<void> {
    await this.entityRepo.delete({ seq });
  }

  public async deleteByMemberAndTypeAsync(memberSeq: number, type: 0 | 1): Promise<void> {
    await this.entityRepo.delete({ memberSeq, type });
  }

  public async deleteByEntityAsync(entity: BoardTempEntity): Promise<void> {
    await this.entityRepo.delete(entity);
  }

  public async findBySeqAsync(seq: number): Promise<BoardTempEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        seq,
      },
    });
  }

  public async findByMemberSeqAsync(memberSeq: number): Promise<BoardTempEntity[]> {
    return await this.entityRepo.find({
      where: {
        memberSeq,
      },
    });
  }

  public async findByMemberAndTypeAsync(memberSeq: number, type: 0 | 1): Promise<BoardTempEntity[]> {
    return await this.entityRepo.find({
      where: {
        memberSeq,
        type,
      },
    });
  }

  public async updateAsync(entity: BoardTempEntity): Promise<BoardTempEntity> {
    return await this.entityRepo.save(entity);
  }
}
