import { Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { PopupEntity } from '../entities';

@Injectable()
export default class PopupRepository {
  constructor(
    @InjectRepository(PopupEntity)
    private readonly entityRepo: Repository<PopupEntity>,
  ) {}

  public async createAsync(entity: PopupEntity): Promise<PopupEntity> {
    return await this.entityRepo.save(entity);
  }

  public async deleteBySeqAsync(seq: number): Promise<void> {
    await this.entityRepo.delete({ seq });
  }

  public async deleteByEntityAsync(entity: PopupEntity): Promise<void> {
    await this.entityRepo.delete(entity);
  }

  public async findBySeqAsync(seq: number): Promise<PopupEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        seq,
      },
    });
  }

  public async findAllAsync(): Promise<PopupEntity[]> {
    return await this.entityRepo.find();
  }

  public async findPaginaedAsync(skip?: number, take?: number): Promise<[PopupEntity[], number]> {
    return await this.entityRepo.findAndCount({
      order: {
        signdate: 'DESC',
      },
      skip,
      take,
    });
  }

  public async findActiveAsync(): Promise<PopupEntity[]> {
    return await this.entityRepo.find({
      where: {
        chkdisplay: '1',
      },
      order: {
        signdate: 'DESC',
      },
      take: 3,
    });
  }

  public async updateAsync(entity: PopupEntity): Promise<PopupEntity> {
    return await this.entityRepo.save(entity);
  }
}
