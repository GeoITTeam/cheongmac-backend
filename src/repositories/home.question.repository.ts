import { DataSource, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { HomeQuestionEntity } from '../entities';

@Injectable()
export default class HomeQuestionRepository {
  constructor(
    @InjectRepository(HomeQuestionEntity, 'default')
    private readonly entityRepo: Repository<HomeQuestionEntity>,
    private readonly dataSource: DataSource,
  ) {}

  public async createAsync(entity: HomeQuestionEntity): Promise<HomeQuestionEntity> {
    const queryRunner = this.dataSource.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      await queryRunner.manager
        .createQueryBuilder()
        .update(HomeQuestionEntity)
        .set({ order: () => '`order_by` + 1' })
        .execute();

      entity.order = 1;
      await queryRunner.manager.save(entity);

      await queryRunner.commitTransaction();

      return entity;
    } catch (err) {
      await queryRunner.rollbackTransaction();
      throw err;
    } finally {
      await queryRunner.release();
    }
  }

  public async deleteByIdAsync(id: number): Promise<void> {
    await this.entityRepo.delete({ id });
  }

  public async deleteByEntityAsync(entity: HomeQuestionEntity): Promise<void> {
    await this.entityRepo.remove(entity);
  }

  public async findAllAsync(): Promise<HomeQuestionEntity[]> {
    return await this.entityRepo.find({
      order: {
        order: 'ASC',
      },
    });
  }

  public async findByIdAsync(id: number): Promise<HomeQuestionEntity | null> {
    return await this.entityRepo.findOne({
      where: {
        id,
      },
    });
  }

  public async updateAsync(entity: HomeQuestionEntity): Promise<HomeQuestionEntity> {
    return await this.entityRepo.save(entity);
  }
}
