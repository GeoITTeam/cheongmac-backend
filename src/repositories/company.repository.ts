import {Repository} from 'typeorm';
import {Injectable} from '@nestjs/common';
import {InjectRepository} from '@nestjs/typeorm';
import {CompanyEntity} from '../entities';

@Injectable()
export default class CompanyRepository {
  constructor(
    @InjectRepository(CompanyEntity, 'default')
    private readonly entityRepo: Repository<CompanyEntity>,
  ) {}

  public async createAsync(entity: CompanyEntity): Promise<CompanyEntity> {
    return await this.entityRepo.save(entity);
  }

  public async findByIdAsync(id: number): Promise<CompanyEntity | null> {
    return await this.entityRepo.findOne({
      where: {
        id,
      },
    });
  }

  public async findFirstAsync(): Promise<CompanyEntity | null> {
    const allEntities = await this.entityRepo.find()
    return allEntities.length > 0 ? allEntities[0] : null;
  }

  public async updateAsync(entity: CompanyEntity): Promise<CompanyEntity> {
    return await this.entityRepo.save(entity);
  }
}
