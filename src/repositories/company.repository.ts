import { Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CompanyEntity } from '../entities';

@Injectable()
export default class CompanyRepository {
  constructor(
    @InjectRepository(CompanyEntity, 'default')
    private readonly entityRepo: Repository<CompanyEntity>,
  ) {}

  public async createAsync(entity: CompanyEntity): Promise<CompanyEntity> {
    return await this.entityRepo.save(entity);
  }

  public async findByIdAsync(id: number): Promise<CompanyEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        id,
      },
    });
  }

  public async findFirstAsync(): Promise<CompanyEntity | undefined> {
    return await this.entityRepo.findOne();
  }

  public async updateAsync(entity: CompanyEntity): Promise<CompanyEntity> {
    return await this.entityRepo.save(entity);
  }
}
