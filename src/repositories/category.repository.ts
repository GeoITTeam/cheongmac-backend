import { Repository } from 'typeorm/index';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CategoryEntity } from '../entities';

@Injectable()
export default class CategoryRepository {
  constructor(
    @InjectRepository(CategoryEntity)
    private readonly entityRepo: Repository<CategoryEntity>,
  ) {}

  public async getAllAsync(): Promise<CategoryEntity[]> {
    return await this.entityRepo.find();
  }
}
