import { Repository } from 'typeorm/index';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { SetCompnayEntity } from '../entities';

@Injectable()
export default class SetCompnayRepository {
  constructor(
    @InjectRepository(SetCompnayEntity)
    private readonly entityRepo: Repository<SetCompnayEntity>,
  ) {}

  public async getFirstAsync(): Promise<SetCompnayEntity | undefined> {
    return await this.entityRepo.findOne();
  }

  public async getAllAsync(): Promise<SetCompnayEntity[]> {
    return await this.entityRepo.find();
  }
}
