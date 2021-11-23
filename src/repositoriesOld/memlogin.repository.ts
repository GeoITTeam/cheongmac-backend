import { Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MemLoginEntity } from '../entitiesOld';

@Injectable()
export default class MemLoginRepository {
  constructor(
    @InjectRepository(MemLoginEntity, 'old')
    private readonly entityRepo: Repository<MemLoginEntity>,
  ) {}

  public async createAsync(entity: MemLoginEntity): Promise<MemLoginEntity> {
    return await this.entityRepo.save(entity);
  }

  public async findAllAsync(): Promise<MemLoginEntity[]> {
    return await this.entityRepo.find({ take: 300 });
  }
}
