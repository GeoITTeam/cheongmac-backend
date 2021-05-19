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

  public async createAsync(entity: SMSSendEntity): Promise<SMSSendEntity> {
    return await this.entityRepo.save(entity);
  }

  public async getAllAsync(): Promise<SMSSendEntity[]> {
    return await this.entityRepo.find();
  }

  public async findByDescAsync(skip?: number, take?: number): Promise<[SMSSendEntity[], number]> {
    return await this.entityRepo.findAndCount({
      order: {
        signdate: 'DESC',
      },
      skip,
      take,
    });
  }
}
