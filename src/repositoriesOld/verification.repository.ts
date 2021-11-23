import { In, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { VerificationEntity } from '../entitiesOld';

@Injectable()
export default class VerificationRepository {
  constructor(
    @InjectRepository(VerificationEntity, 'old')
    private readonly entityRepo: Repository<VerificationEntity>,
  ) {}

  public async createAsync(entity: VerificationEntity): Promise<VerificationEntity> {
    return await this.entityRepo.save(entity);
  }

  public async findBySeqAsync(seq: number): Promise<VerificationEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        seq,
      },
    });
  }

  public async findByHPAsync(hp: string): Promise<VerificationEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        hp,
      },
    });
  }

  public async findAllAsync(): Promise<VerificationEntity[]> {
    return await this.entityRepo.find();
  }

  public async deleteBySeqAsync(seq: number): Promise<void> {
    await this.entityRepo.delete({ seq });
  }

  public async deleteBySeqsAsync(seqs: number[]): Promise<void> {
    await this.entityRepo.delete({ seq: In(seqs) });
  }

  public async deleteByHPAsync(hp: string): Promise<void> {
    await this.entityRepo.delete({ hp });
  }

  public async deleteByEntityAsync(entity: VerificationEntity): Promise<void> {
    await this.entityRepo.delete(entity);
  }

  public async updateAsync(entity: VerificationEntity): Promise<VerificationEntity> {
    return await this.entityRepo.save(entity);
  }
}
