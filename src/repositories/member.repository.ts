import { Repository } from 'typeorm/index';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MemberEntity } from '../entities';

@Injectable()
export default class MemberRepository {
  constructor(
    @InjectRepository(MemberEntity)
    private readonly entityRepo: Repository<MemberEntity>,
  ) {}

  public async getAllAsync(): Promise<MemberEntity[]> {
    return await this.entityRepo.find();
  }
}
