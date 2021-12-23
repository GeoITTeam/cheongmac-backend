import DayJS from 'dayjs';
import { Controller, Get, HttpStatus, Param, Post } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { BoardDetailDto, WithPrevNext } from '../dtosOld';
import { AuthHistoryEntity, EntranceEntity, EntrancePowerEntity, RecommendationAnswerEntity } from '../entitiesLog';
import { toBoardDetail } from '../extensionsOld';
import {
  AuthHistoryRepository,
  EntrancePowerRepository,
  EntranceRepository,
  NotificationAlimtalkRepository,
  RecommendationAnswerRepository,
} from '../repositoriesLog';
import {
  MemLoginRepositoryOld,
  BoardRepositoryOld,
  LogEntrancePowerRepositoryOld,
  LogEntranceRepositoryOld,
  LogRecommendationRepositoryOld,
} from '../repositoriesOld';
import { IPLoopUpService, MelissaRecord, NaverGeoResultType } from '../shared/services';

@Controller('Test/geo')
@ApiTags('Test/geo')
export default class TestController {
  constructor(
    private readonly authHistoryRepo: AuthHistoryRepository,
    private readonly entranceRepo: EntranceRepository,
    private readonly entranceRepoOld: LogEntranceRepositoryOld,
    private readonly entrancePowerRepo: EntrancePowerRepository,
    private readonly entrancePowerRepoOld: LogEntrancePowerRepositoryOld,
    private readonly recommRepo: RecommendationAnswerRepository,
    private readonly recommRepoOld: LogRecommendationRepositoryOld,
    private readonly memLoginOld: MemLoginRepositoryOld,
    private readonly lookUpSvc: IPLoopUpService,
    private readonly boardRepo: BoardRepositoryOld,
  ) {}

  /*
  @Get('migrations/power')
  @ApiOperation({ summary: 'N/A' })
  @ApiResponse({ status: HttpStatus.OK })
  async migrationPowerAsync(): Promise<string> {
    const olds = await this.entrancePowerRepoOld.findAllAsync();
    for await (const old of olds) {
      const newEntity = new EntrancePowerEntity(
        old.userIp,
        old.keyword,
        old.city,
        old.dong,
        old.latitude,
        old.longitude,
        old.provider === '' && old.connectionType !== '' ? old.connectionType : old.provider,
        old.platform,
        DayJS.unix(old.signdate).toDate(),
      );
      await this.entrancePowerRepo.createAsync(newEntity);
    }

    return 'Done';
  }

  @Get('migrations/recomm')
  @ApiOperation({ summary: 'N/A' })
  @ApiResponse({ status: HttpStatus.OK })
  async migrationPowerAsync(): Promise<string> {
    const olds = await this.recommRepoOld.findAllAsync();
    for await (const old of olds) {
      const newEntity = new RecommendationAnswerEntity(
        // @ts-ignore
        old.answer1,
        old.answer2,
        old.answer3,
        old.answer4,
        old.answer5,
        DayJS.unix(old.signdate).toDate(),
      );
      await this.recommRepo.createAsync(newEntity);
    }

    return 'Done';
  }

  @Get('migrations/entrance')
  @ApiOperation({ summary: 'N/A' })
  @ApiResponse({ status: HttpStatus.OK })
  async migrationEntranceAsync(): Promise<string> {
    const olds = await this.entranceRepoOld.findAllAsync();
    for await (const old of olds) {
      const newEntity = new EntranceEntity(
        old.userIp,
        old.city,
        old.dong,
        old.latitude,
        old.longitude,
        old.provider === '' && old.connectionType !== '' ? old.connectionType : old.provider,
        old.platform,
      );
      await this.entranceRepo.createAsync(newEntity);
    }

    return 'Done';
  }
  */

  @Get('lookup/ip/:ip')
  @ApiOperation({ summary: 'IP Lookup 테스트' })
  @ApiResponse({ status: HttpStatus.OK })
  async testinfoFromIPv2Async(@Param('ip') ip: string): Promise<NaverGeoResultType | undefined> {
    const res = await this.lookUpSvc.getLoopUpInfoAsync(ip);

    return res;
  }

  @Get('lookup/melissa/ip/:ip')
  @ApiOperation({ summary: 'IP Lookup 테스트' })
  @ApiResponse({ status: HttpStatus.OK })
  async testinfoFromIPAsync(@Param('ip') ip: string): Promise<MelissaRecord | undefined> {
    const res = await this.lookUpSvc.getLoopUpMelissaAsync(ip);

    return res;
  }

  @Get('board/pagination/cursor')
  @ApiOperation({ summary: 'Cursor Pagination 테스트' })
  @ApiResponse({ status: HttpStatus.OK })
  async testCursorPaginationAsync(): Promise<WithPrevNext<BoardDetailDto>> {
    const res = await this.boardRepo.findWithPrevNextAsync(1163);

    return {
      prev: res[0] ? toBoardDetail(res[0]) : null,
      current: toBoardDetail(res[1]),
      next: res[2] ? toBoardDetail(res[2]) : null,
    };
  }

  @Post('board/new/expired')
  @ApiOperation({ summary: '만료된 NEW 게시글 비활성화 테스트' })
  @ApiResponse({ status: HttpStatus.OK, type: Boolean })
  async testcheckExpiredNewAsync(): Promise<boolean> {
    const boards = await this.boardRepo.findExpiredNewAsync();
    boards.forEach(async (board) => {
      board.updateNewState();
    });

    await this.boardRepo.updateMultipleAsync(boards);

    return true;
  }

  @Post('board/reset/content')
  @ApiOperation({ summary: '게시글 본문 초기화 테스트' })
  @ApiResponse({ status: HttpStatus.OK, type: Boolean })
  async testResetContentAsync(): Promise<boolean> {
    const seqs = [2619, 2609, 2608, 1331, 1333];
    const boards = await this.boardRepo.findBySeqsAsync(seqs);
    boards.forEach(async (board) => {
      board.resetContents();
    });

    await this.boardRepo.updateMultipleAsync(boards);

    return true;
  }
}
