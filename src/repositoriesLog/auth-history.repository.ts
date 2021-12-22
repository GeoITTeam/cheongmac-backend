import { Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { AuthHistoryEntity } from '../entitiesLog';

@Injectable()
export default class AuthHistoryRepository {
  constructor(
    @InjectRepository(AuthHistoryEntity, 'default')
    private readonly entityRepo: Repository<AuthHistoryEntity>,
  ) {}

  public async createAsync(entity: AuthHistoryEntity): Promise<AuthHistoryEntity> {
    return await this.entityRepo.save(entity);
  }
}
