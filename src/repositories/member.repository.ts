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

  public async findAllAsync(): Promise<MemberEntity[]> {
    return await this.entityRepo.find();
  }

  public async findByIdAsync(id: string): Promise<MemberEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        id,
      },
    });
  }

  public async updateAsync(entity: MemberEntity): Promise<MemberEntity> {
    return await this.entityRepo.save(entity);
  }
}
