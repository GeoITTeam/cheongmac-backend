import { Controller, HttpStatus, Post } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { BoardRepository } from '../repositories';

@Controller('Test/geo')
@ApiTags('Test/geo')
export default class TestController {
  constructor(private readonly boardRepo: BoardRepository) {}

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
