import { Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ArtistEntity } from '../entities';

@Injectable()
export default class ArtistRepository {
  constructor(
    @InjectRepository(ArtistEntity, 'default')
    private readonly entityRepo: Repository<ArtistEntity>,
  ) {}

  public async createAsync(entity: ArtistEntity): Promise<ArtistEntity> {
    return await this.entityRepo.save(entity);
  }

  public async deleteByIdAsync(id: number): Promise<void> {
    await this.entityRepo.delete({ id });
  }

  public async deleteByEntityAsync(entity: ArtistEntity): Promise<void> {
    await this.entityRepo.delete(entity);
  }

  public async findByIdAsync(id: number): Promise<ArtistEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        id,
      },
    });
  }

  public async findByNameAsync(name: string): Promise<ArtistEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        name,
      },
    });
  }

  public async findAllAsync(includeWorks = false): Promise<[ArtistEntity[], number]> {
    if (includeWorks) {
      return await this.entityRepo.findAndCount({
        relations: ['works'],
      });
    }

    return await this.entityRepo.findAndCount();
  }

  public async findPaginaedAsync(skip?: number, take?: number): Promise<[ArtistEntity[], number]> {
    return await this.entityRepo.findAndCount({
      skip,
      take,
    });
  }

  public async updateAsync(entity: ArtistEntity): Promise<ArtistEntity> {
    return await this.entityRepo.save(entity);
  }
}
