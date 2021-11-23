import { Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { SetCompnayEntity } from '../entitiesOld';

@Injectable()
export default class SetCompnayRepository {
  constructor(
    @InjectRepository(SetCompnayEntity, 'old')
    private readonly entityRepo: Repository<SetCompnayEntity>,
  ) {}

  public async findBySeqAsync(seq: number): Promise<SetCompnayEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        seq,
      },
    });
  }

  public async findFirstAsync(): Promise<SetCompnayEntity | undefined> {
    return await this.entityRepo.findOne();
  }

  public async findAllAsync(): Promise<SetCompnayEntity[]> {
    return await this.entityRepo.find();
  }

  public async updateAsync(entity: SetCompnayEntity): Promise<SetCompnayEntity> {
    return await this.entityRepo.save(entity);
  }
}
