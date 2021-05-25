import { Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ReserveEntity } from '../entities';

@Injectable()
export default class ReserveRepository {
  constructor(
    @InjectRepository(ReserveEntity)
    private readonly entityRepo: Repository<ReserveEntity>,
  ) {}

  public async findAllAsync(): Promise<ReserveEntity[]> {
    return await this.entityRepo.find();
  }
}
