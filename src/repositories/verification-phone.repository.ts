import { In, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { VerificationPhoneEntity } from '../entities';

@Injectable()
export default class VerificationPhoneRepository {
  constructor(
    @InjectRepository(VerificationPhoneEntity, 'default')
    private readonly entityRepo: Repository<VerificationPhoneEntity>,
  ) {}

  public async createAsync(entity: VerificationPhoneEntity): Promise<VerificationPhoneEntity> {
    return await this.entityRepo.save(entity);
  }

  public async findByIdAsync(id: number): Promise<VerificationPhoneEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        id,
      },
    });
  }

  public async findByPhoneNumberAsync(phoneNumber: string): Promise<VerificationPhoneEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        phoneNumber,
      },
    });
  }

  public async findAllAsync(): Promise<VerificationPhoneEntity[]> {
    return await this.entityRepo.find();
  }

  public async deleteByIdAsync(id: number): Promise<void> {
    await this.entityRepo.delete({ id });
  }

  public async deleteByIdsAsync(ids: number[]): Promise<void> {
    await this.entityRepo.delete({ id: In(ids) });
  }

  public async deleteByPhoneNumberAsync(phoneNumber: string): Promise<void> {
    await this.entityRepo.delete({ phoneNumber });
  }

  public async deleteByEntityAsync(entity: VerificationPhoneEntity): Promise<void> {
    await this.entityRepo.delete(entity);
  }

  public async updateAsync(entity: VerificationPhoneEntity): Promise<VerificationPhoneEntity> {
    return await this.entityRepo.save(entity);
  }
}
