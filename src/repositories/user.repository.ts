import {FindOperator, In, Like, Not, Repository} from 'typeorm';
import {Injectable} from '@nestjs/common';
import {InjectRepository} from '@nestjs/typeorm';
import {UserEntity} from '../entities';

@Injectable()
export default class UserRepository {
  constructor(
    @InjectRepository(UserEntity, 'default')
    private readonly entityRepo: Repository<UserEntity>,
  ) {}

  public async createAsync(entity: UserEntity): Promise<UserEntity> {
    return await this.entityRepo.save(entity);
  }

  public async deleteByIdAsync(id: number): Promise<void> {
    await this.entityRepo.delete({ id });
  }

  public async deleteByEntityAsync(entity: UserEntity): Promise<void> {
    await this.entityRepo.remove(entity);
  }

  public async findByIdAsync(id: number): Promise<UserEntity | null> {
    return await this.entityRepo.findOne({
      where: {
        id,
      },
    });
  }

  public async findByUsernameAsync(username: string): Promise<UserEntity | null> {
    return await this.entityRepo.findOne({
      where: {
        username,
      },
    });
  }

  public async findByPhoneNumberAsync(phoneNumber: string): Promise<UserEntity | null> {
    return await this.entityRepo.findOne({
      where: {
        phoneNumber,
      },
    });
  }

  public async findByNameAndPhoneNumberAsync(name: string, phoneNumber: string): Promise<UserEntity | null> {
    return await this.entityRepo.findOne({
      where: {
        name,
        phoneNumber,
      },
    });
  }

  public async findByUsernameAndNameAndPhoneNumberAsync(
    username: string,
    name: string,
    phoneNumber: string,
  ): Promise<UserEntity | null> {
    return await this.entityRepo.findOne({
      where: {
        username,
        name,
        phoneNumber,
      },
    });
  }

  public async findMultipleByPhoneNumberAsync(phoneNumber: string): Promise<UserEntity[]> {
    return await this.entityRepo.find({
      where: {
        phoneNumber,
      },
    });
  }

  public async findMultipleByNameAndPhoneNumberAsync(name: string, phoneNumber: string): Promise<UserEntity[]> {
    return await this.entityRepo.find({
      where: {
        name,
        phoneNumber,
      },
    });
  }

  public async findAllAsync(skip?: number, take?: number): Promise<[UserEntity[], number]> {
    return await this.entityRepo.findAndCount({
      order: {
        rank: 'ASC',
      },
      skip,
      take,
    });
  }

  public async findActiveAsync(skip?: number, take?: number): Promise<[UserEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        rank: Not(0),
      },
      order: {
        rank: 'ASC',
      },
      skip,
      take,
    });
  }

  public async findAdminAsync(skip?: number, take?: number): Promise<[UserEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        rank: In([1, 2]),
      },
      order: {
        rank: 'ASC',
      },
      skip,
      take,
    });
  }

  public async findUserAsync(skip?: number, take?: number): Promise<[UserEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        rank: 3,
      },
      skip,
      take,
    });
  }

  public async findWithdrawalAsync(skip?: number, take?: number): Promise<[UserEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        rank: 0,
      },
      skip,
      take,
    });
  }

  public async findContainsByPhoneNumberAsync(
    query: string,
    searchType: 'all' | 'withdrawal' | 'admin' | 'member',
    skip?: number,
    take?: number,
  ): Promise<[UserEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        phoneNumber: Like(`%${query}%`),
        rank: this.getRankBySearchType(searchType),
      },
      skip,
      take,
    });
  }

  public async findContainsByUsernameAsync(
    query: string,
    searchType: 'all' | 'withdrawal' | 'admin' | 'member',
    skip?: number,
    take?: number,
  ): Promise<[UserEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        username: Like(`%${query}%`),
        rank: this.getRankBySearchType(searchType),
      },
      skip,
      take,
    });
  }

  public async findContainsByNameAsync(
    query: string,
    searchType: 'all' | 'withdrawal' | 'admin' | 'member',
    skip?: number,
    take?: number,
  ): Promise<[UserEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        name: Like(`%${query}%`),
        rank: this.getRankBySearchType(searchType),
      },
      skip,
      take,
    });
  }

  public async updateAsync(entity: UserEntity): Promise<UserEntity> {
    return await this.entityRepo.save(entity);
  }

  private getRankBySearchType(searchType: 'all' | 'withdrawal' | 'admin' | 'member'): NonNullable<0 | 1 | 2 | 3> | FindOperator<NonNullable<0 | 1 | 2 | 3>> {
    if (searchType === 'withdrawal') {
      return 0;
    }
    if (searchType === 'admin') {
      return In([1, 2]);
    }
    if (searchType === 'member') {
      return 3;
    }

    return In([0, 1, 2, 3]);
  }
}
