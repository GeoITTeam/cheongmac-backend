import { Controller, Get, HttpStatus, Param, Post } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { BoardRepository } from '../repositories';
import { IPLoopUpService, MelissaResultType } from '../shared/services';

@Controller('Test/geo')
@ApiTags('Test/geo')
export default class TestController {
  constructor(private readonly lookUpSvc: IPLoopUpService, private readonly boardRepo: BoardRepository) {}

  @Get('lookup/ip/:ip')
  @ApiOperation({ summary: '만료된 NEW 게시글 비활성화 테스트' })
  @ApiResponse({ status: HttpStatus.OK })
  async testinfoFromIPAsync(@Param('ip') ip: string): Promise<MelissaResultType | undefined> {
    const res = await this.lookUpSvc.getLoopUpInfoAsync(ip);

    return res;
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
}
