import { Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ReserveCounselEntity } from '../entities';

@Injectable()
export default class ReserveCounselRepository {
  constructor(
    @InjectRepository(ReserveCounselEntity)
    private readonly entityRepo: Repository<ReserveCounselEntity>,
  ) {}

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
}
