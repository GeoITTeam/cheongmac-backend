import { Like, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CounselTelEntity } from '../entities';

@Injectable()
export default class CounselTelRepository {
  constructor(
    @InjectRepository(CounselTelEntity, 'default')
    private readonly entityRepo: Repository<CounselTelEntity>,
  ) {}

  public async createAsync(entity: CounselTelEntity): Promise<CounselTelEntity> {
    return await this.entityRepo.save(entity);
  }

  public async deleteByIdAsync(id: number): Promise<void> {
    await this.entityRepo.delete({ id });
  }

  public async deleteByEntityAsync(entity: CounselTelEntity): Promise<void> {
    await this.entityRepo.delete(entity);
  }

  public async findByIdAsync(id: number): Promise<CounselTelEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        id,
      },
    });
  }

  public async findAllAsync(): Promise<CounselTelEntity[]> {
    return await this.entityRepo.find();
  }

  public async findPaginaedAsync(skip?: number, take?: number): Promise<[CounselTelEntity[], number]> {
    return await this.entityRepo.findAndCount({
      order: {
        createdAt: 'DESC',
      },
      skip,
      take,
    });
  }

  public async findContainsByChargeAsync(
    query: string,
    skip?: number,
    take?: number,
  ): Promise<[CounselTelEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        charge: Like(`%${query}%`),
      },
      order: {
        createdAt: 'DESC',
      },
      skip,
      take,
    });
  }

  public async findContainsByUserNameAsync(
    query: string,
    skip?: number,
    take?: number,
  ): Promise<[CounselTelEntity[], number]> {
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

  public async findContainsByUserPhoneNumberAsync(
    query: string,
    skip?: number,
    take?: number,
  ): Promise<[CounselTelEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        userPhoneNumber: Like(`%${query}%`),
      },
      order: {
        createdAt: 'DESC',
      },
      skip,
      take,
    });
  }

  public async findContainsByNameAndNumberAndChargeAsync(
    query: string,
    skip?: number,
    take?: number,
  ): Promise<[CounselTelEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: [
        { userName: Like(`%${query}%`) },
        { userPhoneNumber: Like(`%${query}%`) },
        { charge: Like(`%${query}%`) },
      ],
      order: {
        createdAt: 'DESC',
      },
      skip,
      take,
    });
  }

  public async updateAsync(entity: CounselTelEntity): Promise<CounselTelEntity> {
    return await this.entityRepo.save(entity);
  }
}
