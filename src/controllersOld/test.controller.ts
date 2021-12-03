import { Controller, Get, HttpStatus, Param, Post } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { BoardDetailDto, WithPrevNext } from '../dtosOld';
import { toBoardDetail } from '../extensionsOld';
import { BoardRepositoryOld } from '../repositoriesOld';
import { IPLoopUpService, MelissaRecord, NaverGeoResultType } from '../shared/services';

@Controller('Test/geo')
@ApiTags('Test/geo')
export default class TestController {
  constructor(private readonly lookUpSvc: IPLoopUpService, private readonly boardRepo: BoardRepositoryOld) {}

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
