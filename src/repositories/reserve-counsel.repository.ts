import { Repository } from 'typeorm/index';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ReserveCounselEntity } from '../entities';

@Injectable()
export default class ReserveCounselRepository {
  constructor(
    @InjectRepository(ReserveCounselEntity)
    private readonly entityRepo: Repository<ReserveCounselEntity>,
  ) {}

  public async getAllAsync(): Promise<ReserveCounselEntity[]> {
    return await this.entityRepo.find();
  }
}
