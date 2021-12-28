import { Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { LikeEntity } from '../entitiesOld';

@Injectable()
export default class LikeRepository {
  constructor(
    @InjectRepository(LikeEntity, 'old')
    private readonly entityRepo: Repository<LikeEntity>,
  ) {}

  public async createAsync(entity: LikeEntity): Promise<LikeEntity> {
    return await this.entityRepo.save(entity);
  }

  public async deleteBySeqAsync(seq: number): Promise<void> {
    await this.entityRepo.delete({ seq });
  }

  public async deleteByEntityAsync(entity: LikeEntity): Promise<void> {
    await this.entityRepo.delete(entity);
  }

  public async deleteByMemberSeqAsync(memberSeq: number): Promise<void> {
    await this.entityRepo.delete({ memberSeq });
  }

  public async deleteByBoardSeqAsync(boardSeq: number): Promise<void> {
    await this.entityRepo.delete({ boardSeq });
  }

  public async findByBoardAndMemberSeqAsync(memberSeq: number, boardSeq: number): Promise<LikeEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        memberSeq,
        boardSeq,
      },
    });
  }

  public async findByBoardSeqAsync(boardSeq: number): Promise<LikeEntity[]> {
    return await this.entityRepo.find({
      where: {
        boardSeq,
      },
      order: {
        signdate: 'ASC',
      },
    });
  }

  public async findByMemberSeqAsync(memberSeq: number, includeBoard = false): Promise<LikeEntity[]> {
    if (includeBoard) {
      return await this.entityRepo.find({
        where: {
          memberSeq,
        },
        relations: ['board'],
      });
    }

    return await this.entityRepo.find({
      where: {
        memberSeq,
      },
    });
  }

  public async updateAsync(entity: LikeEntity): Promise<LikeEntity> {
    return await this.entityRepo.save(entity);
  }

  public async updateByBoardAndMemberSeqAsync(isIncrease: boolean, memberSeq: number, boardSeq: number): Promise<void> {
    const existing = await this.findByBoardAndMemberSeqAsync(memberSeq, boardSeq);
    if (!existing) {
      const newLike = new LikeEntity(memberSeq, boardSeq);
      await this.createAsync(newLike);

      return;
    }
    if (existing && isIncrease) {
      existing.increaseCount();
      await this.updateAsync(existing);
    } else {
      await this.deleteByEntityAsync(existing);
    }
  }
}
