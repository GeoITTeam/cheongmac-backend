import { Repository } from 'typeorm/index';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { SMSSendEntity } from '../entities';

@Injectable()
export default class SMSSendRepository {
  constructor(
    @InjectRepository(SMSSendEntity)
    private readonly entityRepo: Repository<SMSSendEntity>,
  ) {}

  public async getAllAsync(): Promise<SMSSendEntity[]> {
    return await this.entityRepo.find();
  }
}
