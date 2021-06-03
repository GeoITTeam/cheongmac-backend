import { In, Like, Repository } from 'typeorm';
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
      skip,
      take,
    });
  }

  public async findContainsByHPAsync(query: string, skip?: number, take?: number): Promise<[MemberEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        hp: Like(`%${query}%`),
      },
      skip,
      take,
    });
  }

  public async findContainsByIdAsync(query: string, skip?: number, take?: number): Promise<[MemberEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        id: Like(`%${query}%`),
      },
      skip,
      take,
    });
  }

  public async findContainsByNameAsync(query: string, skip?: number, take?: number): Promise<[MemberEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        name: Like(`%${query}%`),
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
}
