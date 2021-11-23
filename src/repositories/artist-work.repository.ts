import { Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ArtistWorkEntity } from '../entities';

@Injectable()
export default class ArtistWorkRepository {
  constructor(
    @InjectRepository(ArtistWorkEntity, 'default')
    private readonly entityRepo: Repository<ArtistWorkEntity>,
  ) {}

  public async createAsync(entity: ArtistWorkEntity): Promise<ArtistWorkEntity> {
    return await this.entityRepo.save(entity);
  }

  public async deleteByIdAsync(id: number): Promise<void> {
    await this.entityRepo.delete({ id });
  }

  public async deleteByEntityAsync(entity: ArtistWorkEntity): Promise<void> {
    await this.entityRepo.delete(entity);
  }

  public async findByIdAsync(id: number, includeArtist = false): Promise<ArtistWorkEntity | undefined> {
    if (includeArtist) {
      return await this.entityRepo.findOne({
        where: {
          id,
        },
        relations: ['artist'],
      });
    }

    return await this.entityRepo.findOne({
      where: {
        id,
      },
    });
  }

  public async findByNameAsync(name: string): Promise<ArtistWorkEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        name,
      },
    });
  }

  public async findAllAsync(includeArtist = false): Promise<[ArtistWorkEntity[], number]> {
    if (includeArtist) {
      return await this.entityRepo.findAndCount({
        relations: ['artist'],
      });
    }

    return await this.entityRepo.findAndCount();
  }

  public async findPaginaedAsync(skip?: number, take?: number): Promise<[ArtistWorkEntity[], number]> {
    return await this.entityRepo.findAndCount({
      skip,
      take,
    });
  }

  public async findByArtistIdAsync(
    artistId: number,
    includeArtist = false,
    skip?: number,
    take?: number,
  ): Promise<[ArtistWorkEntity[], number]> {
    if (includeArtist) {
      return await this.entityRepo.findAndCount({
        where: {
          artistId,
        },
        relations: ['artist'],
        skip,
        take,
      });
    }

    return await this.entityRepo.findAndCount({
      where: {
        artistId,
      },
      skip,
      take,
    });
  }

  public async updateAsync(entity: ArtistWorkEntity): Promise<ArtistWorkEntity> {
    return await this.entityRepo.save(entity);
  }
}
