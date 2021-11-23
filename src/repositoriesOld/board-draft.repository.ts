import { Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { BoardDraftEntity } from '../entitiesOld';

@Injectable()
export default class BoardDraftRepository {
  constructor(
    @InjectRepository(BoardDraftEntity, 'old')
    private readonly entityRepo: Repository<BoardDraftEntity>,
  ) {}

  public async createAsync(entity: BoardDraftEntity): Promise<BoardDraftEntity> {
    return await this.entityRepo.save(entity);
  }

  public async deleteBySeqAsync(seq: number): Promise<void> {
    await this.entityRepo.delete({ seq });
  }

  public async deleteByMemberAndTypeAsync(memberSeq: number, type: 0 | 1): Promise<void> {
    await this.entityRepo.delete({ memberSeq, type });
  }

  public async deleteByEntityAsync(entity: BoardDraftEntity): Promise<void> {
    await this.entityRepo.delete(entity);
  }

  public async findByMemberSeqAsync(memberSeq: number): Promise<BoardDraftEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        memberSeq,
      },
    });
  }

  public async findByMemberAndTypeAsync(memberSeq: number, type: 0 | 1): Promise<BoardDraftEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        memberSeq,
        type,
      },
    });
  }

  public async updateAsync(entity: BoardDraftEntity): Promise<BoardDraftEntity> {
    return await this.entityRepo.save(entity);
  }
}
