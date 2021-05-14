import { BadRequestException, Body, Controller, Get, HttpStatus, Post } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CreateBoardInput, BoardDetailDto, BoardPreviewDto } from '../dtos';
import { BoardEntity } from '../entities';
import { toBoardDetail, toBoardsPreview } from '../extensions';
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

  @Post('')
  @ApiOperation({ summary: '게시글 등록' })
  @ApiResponse({ status: HttpStatus.OK, type: BoardDetailDto, description: '새로운 게시글이 등록되었습니다.' })
  async createBoardAsync(@Body() data: CreateBoardInput): Promise<BoardDetailDto> {
    if (!data) {
      throw new BadRequestException('BoardsController.createBoardAsync: 게시글생성 데이터를 찾을 수 없습니다.');
    }

    const newEntity = new BoardEntity(data.forumId, data.subject, data.contents);
    const newBoard = await this.boardRepo.createAsync(newEntity);

    return toBoardDetail(newBoard);
  }
}
