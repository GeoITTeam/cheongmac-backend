import { Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CategoryEntity } from '../entitiesOld';

@Injectable()
export default class CategoryRepository {
  constructor(
    @InjectRepository(CategoryEntity, 'old')
    private readonly entityRepo: Repository<CategoryEntity>,
  ) {}

  public async getAllAsync(): Promise<CategoryEntity[]> {
    return await this.entityRepo.find();
  }
}
