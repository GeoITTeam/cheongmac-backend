import { Repository } from 'typeorm/index';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ReserveEntity } from '../entities';

@Injectable()
export default class ReserveRepository {
  constructor(
    @InjectRepository(ReserveEntity)
    private readonly entityRepo: Repository<ReserveEntity>,
  ) {}

  public async findAllAsync(): Promise<ReserveEntity[]> {
    return await this.entityRepo.find();
  }

  async findCareReviewAsync(skip?: number, take?: number): Promise<[ReserveEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        forumId: 'care_postscript',
      },
      order: {
        signdate: 'DESC',
      },
      skip,
      take,
    });
  }

  async findContributionAsync(skip?: number, take?: number): Promise<[ReserveEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        forumId: 'contribution',
      },
      order: {
        signdate: 'DESC',
      },
      skip,
      take,
    });
  }

  async findMediaAsync(skip?: number, take?: number): Promise<[ReserveEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        forumId: 'media',
      },
      order: {
        signdate: 'DESC',
      },
      skip,
      take,
    });
  }

  async findNewsAsync(skip?: number, take?: number): Promise<[ReserveEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        forumId: 'news',
      },
      order: {
        signdate: 'DESC',
      },
      skip,
      take,
    });
  }

  async findNoticeAsync(skip?: number, take?: number): Promise<[ReserveEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        forumId: 'notice',
      },
      order: {
        signdate: 'DESC',
      },
      skip,
      take,
    });
  }
}
