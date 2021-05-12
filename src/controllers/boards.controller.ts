import { Controller, Get, HttpStatus } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { toBoardsPreview, BoardPreviewDto } from '../dtos';
import { BoardRepository } from '../repositories';

@Controller('Boards')
@ApiTags('Boards')
export default class BoardsController {
  constructor(private readonly boardRepo: BoardRepository) {}

  @Get('')
  @ApiOperation({ summary: '모든 게시판 데이터 불러오기' })
  @ApiResponse({ status: HttpStatus.OK, type: [BoardPreviewDto] })
  async getAllBoardsAsync(): Promise<BoardPreviewDto[]> {
    const boards = await this.boardRepo.getAllAsync();
    return toBoardsPreview(boards);
  }
}
