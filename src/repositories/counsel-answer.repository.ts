import { Like, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CounselAnswerEntity } from '../entities';

@Injectable()
export default class CounselAnswerRepository {
  constructor(
    @InjectRepository(CounselAnswerEntity, 'default')
    private readonly entityRepo: Repository<CounselAnswerEntity>,
  ) {}

  public async createAsync(entity: CounselAnswerEntity): Promise<CounselAnswerEntity> {
    return await this.entityRepo.save(entity);
  }

  public async deleteByIdAsync(id: number): Promise<void> {
    await this.entityRepo.delete({ id });
  }

  public async deleteByCounselIdAsync(counselId: number): Promise<void> {
    await this.entityRepo.delete({ counselId });
  }

  public async deleteByEntityAsync(entity: CounselAnswerEntity): Promise<void> {
    await this.entityRepo.delete(entity);
  }

  public async findByIdAsync(id: number): Promise<CounselAnswerEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        id,
      },
    });
  }

  public async findByCounselIdAsync(counselId: string): Promise<CounselAnswerEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        counselId,
      },
    });
  }

  public async findAllAsync(): Promise<CounselAnswerEntity[]> {
    return await this.entityRepo.find();
  }

  public async findMulitpleByCounselIdAsync(counselId: number): Promise<CounselAnswerEntity[]> {
    return await this.entityRepo.find({
      where: {
        counselId,
      },
    });
  }

  public async findContainsByContentsAsync(
    query: string,
    skip?: number,
    take?: number,
  ): Promise<[CounselAnswerEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: [{ contents: Like(`%${query}%`) }],
      order: {
        createdAt: 'DESC',
      },
      skip,
      take,
    });
  }

  public async updateAsync(entity: CounselAnswerEntity): Promise<CounselAnswerEntity> {
    return await this.entityRepo.save(entity);
  }
}
