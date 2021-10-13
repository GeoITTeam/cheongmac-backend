import DayJS from 'dayjs';
import { getConnection, FindOperator, In, LessThan, Like, Repository } from 'typeorm';
import { buildPaginator } from 'typeorm-cursor-pagination';
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { encodeSeq } from '@/utils';
import { BoardEntity } from '../entities';

@Injectable()
export default class BoardRepository {
  constructor(
    @InjectRepository(BoardEntity)
    private readonly entityRepo: Repository<BoardEntity>,
  ) {}

  public async createAsync(entity: BoardEntity): Promise<BoardEntity> {
    return await this.entityRepo.save(entity);
  }

  public async deleteBySeqAsync(seq: number): Promise<void> {
    await this.entityRepo.delete({ seq });
  }

  public async deleteByEntityAsync(entity: BoardEntity): Promise<void> {
    await this.entityRepo.delete(entity);
  }

  public async findBySeqAsync(seq: number): Promise<BoardEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        seq,
      },
    });
  }

  public async findWithPrevNextAsync(
    seq: number,
  ): Promise<[BoardEntity | undefined, BoardEntity, BoardEntity | undefined]> {
    const bySeq = await this.findBySeqAsync(seq);
    if (!bySeq) {
      throw new NotFoundException('BoardRepository.findCursorPagedAsync: Board Not Found');
    }

    const queryBuilder = getConnection()
      .getRepository(BoardEntity)
      .createQueryBuilder('crm_board')
      .where('crm_board.forumId = :forumId', { forumId: bySeq.forumId });

    const nextPagePaginator = buildPaginator({
      entity: BoardEntity,
      alias: 'crm_board',
      paginationKeys: ['seq'],
      query: {
        limit: 1,
        afterCursor: encodeSeq(seq),
      },
    });
    const nextPageResult = await nextPagePaginator.paginate(queryBuilder.clone());

    const prevPagePaginator = buildPaginator({
      entity: BoardEntity,
      alias: 'crm_board',
      paginationKeys: ['seq'],
      query: {
        limit: 1,
        beforeCursor: encodeSeq(seq),
      },
    });
    const prevPageResult = await prevPagePaginator.paginate(queryBuilder.clone());

    return [
      nextPageResult.data.length > 0 ? nextPageResult.data[0] : undefined,
      bySeq,
      prevPageResult.data.length > 0 ? prevPageResult.data[0] : undefined,
    ];
  }

  public async findAllAsync(): Promise<BoardEntity[]> {
    return await this.entityRepo.find();
  }

  public async findNewAsync(): Promise<BoardEntity[]> {
    return await this.entityRepo.find({
      where: {
        chkNew: '1',
      },
    });
  }

  public async findExpiredNewAsync(): Promise<BoardEntity[]> {
    return await this.entityRepo.find({
      where: {
        chkNew: '1',
        signdate: LessThan(DayJS().tz('Asia/Seoul').subtract(2, 'week').unix()),
      },
    });
  }

  public async findCareReviewAsync(skip?: number, take?: number): Promise<[BoardEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        forumId: 'care_postscript',
      },
      order: {
        signdate: 'DESC',
      },
      skip,
      take,
    });
  }

  public async findCareReviewHeroAsync(): Promise<BoardEntity[]> {
    return await this.entityRepo.find({
      where: {
        forumId: 'care_postscript',
        isHero: 1,
      },
      order: {
        signdate: 'DESC',
      },
    });
  }

  public async findContributionAsync(skip?: number, take?: number): Promise<[BoardEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        forumId: 'contribution',
      },
      order: {
        signdate: 'DESC',
      },
      skip,
      take,
    });
  }

  public async findMediaAsync(skip?: number, take?: number): Promise<[BoardEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        forumId: 'media',
      },
      order: {
        signdate: 'DESC',
      },
      skip,
      take,
    });
  }

  public async findNewsAsync(skip?: number, take?: number): Promise<[BoardEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        forumId: 'news',
      },
      order: {
        signdate: 'DESC',
      },
      skip,
      take,
    });
  }

  public async findNoticeAsync(skip?: number, take?: number): Promise<[BoardEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        forumId: 'notice',
      },
      order: {
        signdate: 'DESC',
      },
      skip,
      take,
    });
  }

  public async findStoryAsync(skip?: number, take?: number): Promise<[BoardEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        forumId: In(['contribution', 'media', 'news', 'notice']),
      },
      order: {
        signdate: 'DESC',
      },
      skip,
      take,
    });
  }

  public async findContainsByNameAsync(
    query: string,
    searchType: 'story' | 'contribution' | 'media' | 'news' | 'notice' | 'review',
    skip?: number,
    take?: number,
  ): Promise<[BoardEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        name: Like(`%${query}%`),
        forumId: this.getForumIdBySearchType(searchType),
      },
      order: {
        signdate: 'DESC',
      },
      skip,
      take,
    });
  }

  public async findContainsBySubjectAsync(
    query: string,
    searchType: 'story' | 'contribution' | 'media' | 'news' | 'notice' | 'review',
    skip?: number,
    take?: number,
  ): Promise<[BoardEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        subject: Like(`%${query}%`),
        forumId: this.getForumIdBySearchType(searchType),
      },
      order: {
        signdate: 'DESC',
      },
      skip,
      take,
    });
  }

  public async findContainsBySubjectAndContentsAsync(
    query: string,
    searchType: 'story' | 'contribution' | 'media' | 'news' | 'notice' | 'review',
    skip?: number,
    take?: number,
  ): Promise<[BoardEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: [
        { subject: Like(`%${query}%`), forumId: this.getForumIdBySearchType(searchType) },
        { contents: Like(`%${query}%`), forumId: this.getForumIdBySearchType(searchType) },
      ],
      order: {
        signdate: 'DESC',
      },
      skip,
      take,
    });
  }

  public async findContainsByContentsAsync(
    query: string,
    searchType: 'story' | 'contribution' | 'media' | 'news' | 'notice' | 'review',
    skip?: number,
    take?: number,
  ): Promise<[BoardEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        contents: Like(`%${query}%`),
        forumId: this.getForumIdBySearchType(searchType),
      },
      order: {
        signdate: 'DESC',
      },
      skip,
      take,
    });
  }

  public async updateAsync(entity: BoardEntity): Promise<BoardEntity> {
    return await this.entityRepo.save(entity);
  }

  public async updateMultipleAsync(entity: BoardEntity[]): Promise<BoardEntity[]> {
    return await this.entityRepo.save(entity);
  }

  private getForumIdBySearchType(
    searchType: 'story' | 'contribution' | 'media' | 'news' | 'notice' | 'review',
  ): string | FindOperator<string> {
    if (searchType === 'contribution') {
      return 'contribution';
    }
    if (searchType === 'media') {
      return 'media';
    }
    if (searchType === 'news') {
      return 'news';
    }
    if (searchType === 'notice') {
      return 'notice';
    }
    if (searchType === 'review') {
      return 'care_postscript';
    }

    // NOTE: 기존 searcthTpe 없을 시 전체데이터를 불러왔지만, 현재 아무것도 불러오지 않도록 수정됨
    return 'none';
    // return In(['contribution', 'media', 'news', 'notice']);
  }
}
