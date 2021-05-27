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

  public async getAllAsync(): Promise<PopupEntity[]> {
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
}
