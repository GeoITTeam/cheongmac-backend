import { FindOperator, In, Like, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ReserveEntity } from '../entitiesOld';

@Injectable()
export default class ReserveRepository {
  constructor(
    @InjectRepository(ReserveEntity, 'old')
    private readonly entityRepo: Repository<ReserveEntity>,
  ) {}

  public async createAsync(entity: ReserveEntity): Promise<ReserveEntity> {
    return await this.entityRepo.save(entity);
  }

  public async deleteBySeqAsync(seq: number): Promise<void> {
    await this.entityRepo.delete({ seq });
  }

  public async deleteByEntityAsync(entity: ReserveEntity): Promise<void> {
    await this.entityRepo.delete(entity);
  }

  public async findBySeqAsync(seq: number): Promise<ReserveEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        seq,
      },
    });
  }

  public async findBySeqWithPasswordAsync(seq: number, password: string): Promise<ReserveEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        seq,
        passwd: password,
      },
    });
  }

  public async findByUidAsync(uid: string): Promise<ReserveEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        uid,
      },
    });
  }

  public async findByUidsAsync(uids: string[]): Promise<ReserveEntity[]> {
    return await this.entityRepo.find({
      where: {
        uid: In(uids),
      },
    });
  }

  public async findAllAsync(): Promise<ReserveEntity[]> {
    return await this.entityRepo.find();
  }

  public async findOnlineAsync(skip?: number, take?: number): Promise<[ReserveEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        forumId: In(['reserve', 'reserve_open']),
      },
      order: {
        signdate: 'DESC',
      },
      skip,
      take,
    });
  }

  public async findTelAsync(skip?: number, take?: number): Promise<[ReserveEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        forumId: 'reserve_tel',
      },
      order: {
        signdate: 'DESC',
      },
      skip,
      take,
    });
  }

  public async findContainsByUserNameAsync(
    query: string,
    searchType: 'online' | 'tel',
    skip?: number,
    take?: number,
  ): Promise<[ReserveEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        userName: Like(`%${query}%`),
        forumId: this.getForumIdBySearchType(searchType),
      },
      order: {
        signdate: 'DESC',
      },
      skip,
      take,
    });
  }

  public async findContainsBySubjectAsync(
    query: string,
    searchType: 'online' | 'tel',
    skip?: number,
    take?: number,
  ): Promise<[ReserveEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        subject: Like(`%${query}%`),
        forumId: this.getForumIdBySearchType(searchType),
      },
      order: {
        signdate: 'DESC',
      },
      skip,
      take,
    });
  }

  public async findContainsBySubjectAndContentsAsync(
    query: string,
    searchType: 'online' | 'tel',
    skip?: number,
    take?: number,
  ): Promise<[ReserveEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: [
        { subject: Like(`%${query}%`), forumId: this.getForumIdBySearchType(searchType) },
        { contents: Like(`%${query}%`), forumId: this.getForumIdBySearchType(searchType) },
      ],
      order: {
        signdate: 'DESC',
      },
      skip,
      take,
    });
  }

  public async findContainsByContentsAsync(
    query: string,
    searchType: 'online' | 'tel',
    skip?: number,
    take?: number,
  ): Promise<[ReserveEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        contents: Like(`%${query}%`),
        forumId: this.getForumIdBySearchType(searchType),
      },
      order: {
        signdate: 'DESC',
      },
      skip,
      take,
    });
  }

  public async updateAsync(entity: ReserveEntity): Promise<ReserveEntity> {
    return await this.entityRepo.save(entity);
  }

  private getForumIdBySearchType(searchType: 'online' | 'tel'): string | FindOperator<string> {
    if (searchType === 'tel') {
      return 'reserve_tel';
    }

    return In(['reserve', 'reserve_open']);
  }
}
