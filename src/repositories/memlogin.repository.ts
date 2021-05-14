import { Repository } from 'typeorm/index';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MemLoginEntity } from '../entities';

@Injectable()
export default class MemLoginRepository {
  constructor(
    @InjectRepository(MemLoginEntity)
    private readonly entityRepo: Repository<MemLoginEntity>,
  ) {}

  public async findAllAsync(): Promise<MemLoginEntity[]> {
    return await this.entityRepo.find({ take: 300 });
  }
}
