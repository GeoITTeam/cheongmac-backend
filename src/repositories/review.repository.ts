import { Like, Repository } from 'typeorm';
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ReviewEntity } from '../entities';

@Injectable()
export default class ReviewRepository {
  constructor(
    @InjectRepository(ReviewEntity, 'default')
    private readonly entityRepo: Repository<ReviewEntity>,
  ) {}

  public async createAsync(entity: ReviewEntity): Promise<ReviewEntity> {
    return await this.entityRepo.save(entity);
  }

  public async deleteByIdAsync(id: number): Promise<void> {
    await this.entityRepo.delete({ id });
  }

  public async deleteByEntityAsync(entity: ReviewEntity): Promise<void> {
    await this.entityRepo.delete(entity);
  }

  public async findByIdAsync(id: number): Promise<ReviewEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        id,
      },
    });
  }

  public async findAllAsync(): Promise<ReviewEntity[]> {
    return await this.entityRepo.find();
  }

  public async findPaginaedAsync(skip?: number, take?: number): Promise<[ReviewEntity[], number]> {
    return await this.entityRepo.findAndCount({
      order: {
        createdAt: 'DESC',
      },
      skip,
      take,
    });
  }

  public async findHeroAsync(): Promise<[ReviewEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        isHero: 1,
      },
      order: {
        createdAt: 'DESC',
      },
    });
  }

  public async findWithPrevNextAsync(
    id: number,
  ): Promise<[ReviewEntity | undefined, ReviewEntity, ReviewEntity | undefined]> {
    const byId = await this.findByIdAsync(id);
    if (!byId) {
      throw new NotFoundException('ReviewRepository.findWithPrevNextAsync: Review Not Found');
    }

    // TODO: Optimize this with cursor-based paginiation
    const all = await this.findPaginaedAsync(0, 100);
    const existingIndex = all[0].findIndex((item) => item.id === byId.id);
    return [all[0][existingIndex + 1], byId, all[0][existingIndex - 1]];
  }

  public async findContainsByTitleAsync(
    query: string,
    skip?: number,
    take?: number,
  ): Promise<[ReviewEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        title: Like(`%${query}%`),
      },
      order: {
        createdAt: 'DESC',
      },
      skip,
      take,
    });
  }

  public async findContainsByTitleAndContentsAsync(
    query: string,
    skip?: number,
    take?: number,
  ): Promise<[ReviewEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: [
        {
          title: Like(`%${query}%`),
        },
        {
          contents: Like(`%${query}%`),
        },
      ],
      order: {
        createdAt: 'DESC',
      },
      skip,
      take,
    });
  }

  public async findContainsByContentsAsync(
    query: string,
    skip?: number,
    take?: number,
  ): Promise<[ReviewEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        contents: Like(`%${query}%`),
      },
      order: {
        createdAt: 'DESC',
      },
      skip,
      take,
    });
  }

  public async updateAsync(entity: ReviewEntity): Promise<ReviewEntity> {
    return await this.entityRepo.save(entity);
  }
}
