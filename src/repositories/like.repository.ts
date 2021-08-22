import { Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { LikeEntity } from '../entities';

@Injectable()
export default class LikeRepository {
  constructor(
    @InjectRepository(LikeEntity)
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

  public async deleteByBoardSeqAsync(boardSeq: number): Promise<void> {
    await this.entityRepo.delete({ boardSeq });
  }

  public async findByBoardAndUserSeqAsync(userSeq: number, boardSeq: number): Promise<LikeEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        userSeq,
        boardSeq,
      },
    });
  }

  public async findByBoardSeqAsync(boardSeq: number): Promise<LikeEntity[]> {
    return await this.entityRepo.find({
      where: {
        boardSeq,
      },
    });
  }

  public async findByUserSeqAsync(userSeq: number): Promise<LikeEntity[]> {
    return await this.entityRepo.find({
      where: {
        userSeq,
      },
    });
  }

  public async updateAsync(entity: LikeEntity): Promise<LikeEntity> {
    return await this.entityRepo.save(entity);
  }

  public async updateByBoardAndUserSeqAsync(userSeq: number, boardSeq: number): Promise<void> {
    const existing = await this.findByBoardAndUserSeqAsync(userSeq, boardSeq);
    if (!existing) {
      const newLike = new LikeEntity(userSeq, boardSeq);
      await this.createAsync(newLike);
    } else {
      await this.deleteByEntityAsync(existing);
    }
  }
}
