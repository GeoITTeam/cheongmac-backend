import DayJS from 'dayjs';
import { Like, LessThan, Repository } from 'typeorm';
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { convertTypeFromValue, StoryEntity } from '../entities';

@Injectable()
export default class StoryRepository {
  constructor(
    @InjectRepository(StoryEntity, 'default')
    private readonly entityRepo: Repository<StoryEntity>,
  ) {}

  public async createAsync(entity: StoryEntity): Promise<StoryEntity> {
    return await this.entityRepo.save(entity);
  }

  public async deleteByIdAsync(id: number): Promise<void> {
    await this.entityRepo.delete({ id });
  }

  public async deleteByEntityAsync(entity: StoryEntity): Promise<void> {
    await this.entityRepo.delete(entity);
  }

  public async findByIdAsync(id: number): Promise<StoryEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        id,
      },
    });
  }

  public async findAllAsync(): Promise<StoryEntity[]> {
    return await this.entityRepo.find();
  }

  public async findPaginaedAsync(skip?: number, take?: number): Promise<[StoryEntity[], number]> {
    return await this.entityRepo.findAndCount({
      order: {
        createdAt: 'DESC',
      },
      skip,
      take,
    });
  }

  public async findByTypeAsync(type: 1 | 2 | 3 | 4, skip?: number, take?: number): Promise<[StoryEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        type,
      },
      order: {
        createdAt: 'DESC',
      },
      skip,
      take,
    });
  }

  public async findWithPrevNextAsync(
    id: number,
  ): Promise<[StoryEntity | undefined, StoryEntity, StoryEntity | undefined]> {
    const byId = await this.findByIdAsync(id);
    if (!byId) {
      throw new NotFoundException('StoryRepository.findWithPrevNextAsync: Story Not Found');
    }

    // TODO: Optimize this with cursor-based paginiation
    const sameTypes = await this.findByTypeAsync(byId.type, 0, 100);
    const existingIndex = sameTypes[0].findIndex((item) => item.id === byId.id);
    return [sameTypes[0][existingIndex + 1], byId, sameTypes[0][existingIndex - 1]];
  }

  public async findNewAsync(): Promise<[StoryEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        isNew: 1,
      },
      order: {
        createdAt: 'DESC',
      },
    });
  }

  public async findExpiredNewAsync(): Promise<[StoryEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        isNew: 1,
        createdAt: LessThan(DayJS().tz('Asia/Seoul').subtract(1, 'week').unix()),
      },
    });
  }

  public async findContributionAsync(skip?: number, take?: number): Promise<[StoryEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        type: 4,
      },
      order: {
        createdAt: 'DESC',
      },
      skip,
      take,
    });
  }

  public async findMediaAsync(skip?: number, take?: number): Promise<[StoryEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        type: 3,
      },
      order: {
        createdAt: 'DESC',
      },
      skip,
      take,
    });
  }

  public async findStudiesAsync(skip?: number, take?: number): Promise<[StoryEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        type: 2,
      },
      order: {
        createdAt: 'DESC',
      },
      skip,
      take,
    });
  }

  public async findNoticeAsync(skip?: number, take?: number): Promise<[StoryEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        type: 1,
      },
      order: {
        createdAt: 'DESC',
      },
      skip,
      take,
    });
  }

  public async findContainsByTitleAsync(
    query: string,
    searchType?: 'notices' | 'studies' | 'media' | 'contribution',
    skip?: number,
    take?: number,
  ): Promise<[StoryEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        title: Like(`%${query}%`),
        ...(searchType && { type: convertTypeFromValue(searchType) }),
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
    searchType?: 'notices' | 'studies' | 'media' | 'contribution',
    skip?: number,
    take?: number,
  ): Promise<[StoryEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: [
        {
          title: Like(`%${query}%`),
          ...(searchType && { type: convertTypeFromValue(searchType) }),
        },
        {
          contents: Like(`%${query}%`),
          ...(searchType && { type: convertTypeFromValue(searchType) }),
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
    searchType?: 'notices' | 'studies' | 'media' | 'contribution',
    skip?: number,
    take?: number,
  ): Promise<[StoryEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        contents: Like(`%${query}%`),
        ...(searchType && { type: convertTypeFromValue(searchType) }),
      },
      order: {
        createdAt: 'DESC',
      },
      skip,
      take,
    });
  }

  public async updateAsync(entity: StoryEntity): Promise<StoryEntity> {
    return await this.entityRepo.save(entity);
  }

  public async updateMultipleAsync(entity: StoryEntity[]): Promise<StoryEntity[]> {
    return await this.entityRepo.save(entity);
  }
}
