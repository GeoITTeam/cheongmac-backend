import { In, Like, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CounselEntity } from '../entities';

@Injectable()
export default class CounselRepository {
  constructor(
    @InjectRepository(CounselEntity, 'default')
    private readonly entityRepo: Repository<CounselEntity>,
  ) {}

  public async createAsync(entity: CounselEntity): Promise<CounselEntity> {
    return await this.entityRepo.save(entity);
  }

  public async deleteByIdAsync(id: number): Promise<void> {
    await this.entityRepo.delete({ id });
  }

  public async deleteByEntityAsync(entity: CounselEntity): Promise<void> {
    await this.entityRepo.delete(entity);
  }

  public async findByIdAsync(
    id: number,
    includeAnswers = false,
    includeAttachments = false,
  ): Promise<CounselEntity | undefined> {
    // TODO: Optimize this with 'conditional relations'
    if (includeAnswers) {
      return await this.entityRepo.findOne({
        where: {
          id,
        },
        relations: ['answers'],
      });
    }
    if (includeAttachments) {
      return await this.entityRepo.findOne({
        where: {
          id,
        },
        relations: ['attachments'],
      });
    }
    if (includeAnswers && includeAttachments) {
      return await this.entityRepo.findOne({
        where: {
          id,
        },
        relations: ['attachments', 'answers'],
      });
    }

    return await this.entityRepo.findOne({
      where: {
        id,
      },
    });
  }

  public async findByIdAndPasswordAsync(id: number, passwordHash: string): Promise<CounselEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        id,
        passwordHash,
      },
    });
  }

  public async findAllAsync(): Promise<CounselEntity[]> {
    return await this.entityRepo.find();
  }

  public async findPaginaedAsync(skip?: number, take?: number): Promise<[CounselEntity[], number]> {
    return await this.entityRepo.findAndCount({
      order: {
        createdAt: 'DESC',
      },
      skip,
      take,
    });
  }

  public async findByIdsAsync(ids: number[]): Promise<[CounselEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        id: In(ids),
      },
    });
  }

  public async findContainsByUserNameAsync(
    query: string,
    skip?: number,
    take?: number,
  ): Promise<[CounselEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        userName: Like(`%${query}%`),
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
    skip?: number,
    take?: number,
  ): Promise<[CounselEntity[], number]> {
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

  public async findContainsByTitleAndContentsAndNameAsync(
    query: string,
    skip?: number,
    take?: number,
  ): Promise<[CounselEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: [{ title: Like(`%${query}%`) }, { contents: Like(`%${query}%`) }, { userName: Like(`%${query}%`) }],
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
  ): Promise<[CounselEntity[], number]> {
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

  public async updateAsync(entity: CounselEntity): Promise<CounselEntity> {
    return await this.entityRepo.save(entity);
  }
}
