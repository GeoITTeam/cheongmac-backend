import { Repository } from 'typeorm/index';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { BoardEntity } from '../entities';

@Injectable()
export default class BoardRepository {
  constructor(
    @InjectRepository(BoardEntity)
    private readonly entityRepo: Repository<BoardEntity>,
  ) {}

  public async getAllAsync(): Promise<BoardEntity[]> {
    return await this.entityRepo.find({
      order: {
        signdate: 'ASC',
      },
      take: 10,
    });
  }
}
