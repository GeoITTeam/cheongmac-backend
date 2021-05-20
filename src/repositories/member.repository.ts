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

  public async createAsync(entity: MemberEntity): Promise<MemberEntity> {
    return await this.entityRepo.save(entity);
  }

  public async findBySeqAsync(seq: number): Promise<MemberEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        seq,
      },
    });
  }

  public async findByIdAsync(id: string): Promise<MemberEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        id,
      },
    });
  }

  public async findAllAsync(): Promise<MemberEntity[]> {
    return await this.entityRepo.find({
      order: {
        userType: 'ASC',
      },
    });
  }

  public async findAdminAsync(): Promise<MemberEntity[]> {
    return await this.entityRepo.find({
      where: {
        userType: ['1', '2'],
      },
    });
  }

  public async findWithdrawalAsync(): Promise<MemberEntity[]> {
    return await this.entityRepo.find({
      where: {
        userType: '8',
      },
    });
  }

  public async updateAsync(entity: MemberEntity): Promise<MemberEntity> {
    return await this.entityRepo.save(entity);
  }
}
