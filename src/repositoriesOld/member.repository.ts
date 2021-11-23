import { FindOperator, In, Like, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MemberEntity } from '../entitiesOld';

@Injectable()
export default class MemberRepository {
  constructor(
    @InjectRepository(MemberEntity, 'old')
    private readonly entityRepo: Repository<MemberEntity>,
  ) {}

  public async createAsync(entity: MemberEntity): Promise<MemberEntity> {
    return await this.entityRepo.save(entity);
  }

  public async deleteBySeqAsync(seq: number): Promise<void> {
    await this.entityRepo.delete({ seq });
  }

  public async deleteByEntityAsync(entity: MemberEntity): Promise<void> {
    await this.entityRepo.delete(entity);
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

  public async findByHPAsync(hp: string): Promise<MemberEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        hp,
      },
    });
  }

  public async findByNameAndHPAsync(name: string, hp: string): Promise<MemberEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        name,
        hp,
      },
    });
  }

  public async findByIdAndNameAndHPAsync(id: string, name: string, hp: string): Promise<MemberEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        id,
        name,
        hp,
      },
    });
  }

  public async findMultipleByHPAsync(hp: string): Promise<MemberEntity[]> {
    return await this.entityRepo.find({
      where: {
        hp,
      },
    });
  }

  public async findMultipleByNameAndHPAsync(name: string, hp: string): Promise<MemberEntity[]> {
    return await this.entityRepo.find({
      where: {
        name,
        hp,
      },
    });
  }

  public async findAllAsync(skip?: number, take?: number): Promise<[MemberEntity[], number]> {
    return await this.entityRepo.findAndCount({
      order: {
        userType: 'ASC',
      },
      skip,
      take,
    });
  }

  public async findActiveAsync(skip?: number, take?: number): Promise<[MemberEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        userType: In(['1', '2', '9']),
      },
      order: {
        userType: 'ASC',
      },
      skip,
      take,
    });
  }

  public async findAdminAsync(skip?: number, take?: number): Promise<[MemberEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        userType: In(['1', '2']),
      },
      order: {
        userType: 'ASC',
      },
      skip,
      take,
    });
  }

  public async findContainsByHPAsync(
    query: string,
    userType: 'all' | 'admin' | 'withdrawal' | 'user',
    skip?: number,
    take?: number,
  ): Promise<[MemberEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        hp: Like(`%${query}%`),
        userType: this.getUserTypeBySearchType(userType),
      },
      skip,
      take,
    });
  }

  public async findContainsByIdAsync(
    query: string,
    userType: 'all' | 'admin' | 'withdrawal' | 'user',
    skip?: number,
    take?: number,
  ): Promise<[MemberEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        id: Like(`%${query}%`),
        userType: this.getUserTypeBySearchType(userType),
      },
      skip,
      take,
    });
  }

  public async findContainsByNameAsync(
    query: string,
    userType: 'all' | 'admin' | 'withdrawal' | 'user',
    skip?: number,
    take?: number,
  ): Promise<[MemberEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        name: Like(`%${query}%`),
        userType: this.getUserTypeBySearchType(userType),
      },
      skip,
      take,
    });
  }

  public async findUserAsync(skip?: number, take?: number): Promise<[MemberEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        userType: '9',
      },
      order: {
        userType: 'ASC',
      },
      skip,
      take,
    });
  }

  public async findWithdrawalAsync(skip?: number, take?: number): Promise<[MemberEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        userType: '8',
      },
      skip,
      take,
    });
  }

  public async updateAsync(entity: MemberEntity): Promise<MemberEntity> {
    return await this.entityRepo.save(entity);
  }

  private getUserTypeBySearchType(userType: 'all' | 'admin' | 'withdrawal' | 'user'): string | FindOperator<string> {
    if (userType === 'admin') {
      return In(['1', '2']);
    }
    if (userType === 'withdrawal') {
      return '8';
    }
    if (userType === 'user') {
      return '9';
    }

    return In(['1', '2', '8', '9']);
  }
}
