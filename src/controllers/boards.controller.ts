import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  ForbiddenException,
  Get,
  HttpStatus,
  NotAcceptableException,
  NotFoundException,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { ApiOperation, ApiParam, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import {
  BoardDetailDto,
  BoardPreviewDto,
  CreateBoardInput,
  DeleteBoardInput,
  PaginatedItemsViewModel,
  UpdateBoardInput,
} from '../dtos';
import { BoardEntity } from '../entities';
import { toBoardDetail, toBoardsPreview } from '../extensions';
import { BoardRepository, BoardDraftRepository, MemberRepository } from '../repositories';
import { BlobService } from '../shared/services';

@Controller('Boards')
@ApiTags('Boards')
export default class BoardsController {
  constructor(
    private readonly boardRepo: BoardRepository,
    private readonly draftRepo: BoardDraftRepository,
    private readonly memberRepo: MemberRepository,
    private readonly blobSvc: BlobService,
  ) {}

  @Get('')
  @ApiOperation({ summary: '모든 게시판 데이터 불러오기' })
  @ApiResponse({ status: HttpStatus.OK, type: [BoardPreviewDto] })
  async getAllBoardsAsync(): Promise<BoardPreviewDto[]> {
    const boards = await this.boardRepo.findAllAsync();
    return toBoardsPreview(boards);
  }

  @Get('seq/:seq')
  @ApiOperation({ summary: '특정 게시글 데이터 불러오기 by seq' })
  @ApiResponse({ status: HttpStatus.OK, type: BoardDetailDto })
  async getBoardBySeqAsync(@Param('seq') seq: number): Promise<BoardDetailDto> {
    const board = await this.boardRepo.findBySeqAsync(seq);
    if (!board) {
      throw new NotFoundException('BoardsController.getBoardBySeqAsync: 해당 게시글을 찾을 수 없습니다.');
    }

    return toBoardDetail(board);
  }

  @Get('careReview')
  @ApiOperation({ summary: '치료후기 데이터 불러오기' })
  @ApiQuery({ name: 'pageIndex', type: Number })
  @ApiQuery({ name: 'pageSize', type: Number })
  @ApiResponse({ status: HttpStatus.OK })
  async getCareReviewAsync(
    @Query('pageIndex') pageIndex = 0,
    @Query('pageSize') pageSize = 10,
  ): Promise<PaginatedItemsViewModel<BoardPreviewDto>> {
    const [boards, totalItems] = await this.boardRepo.findCareReviewAsync(pageIndex * pageSize, pageSize);

    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toBoardsPreview(boards));
  }

  @Get('story')
  @ApiOperation({ summary: '청맥이야기 데이터 불러오기 (공지사항, 착한청맥, 청맥뉴스, 연구학회)' })
  @ApiQuery({ name: 'pageIndex', type: Number })
  @ApiQuery({ name: 'pageSize', type: Number })
  @ApiResponse({ status: HttpStatus.OK })
  async getStoryAsync(
    @Query('pageIndex') pageIndex = 0,
    @Query('pageSize') pageSize = 10,
  ): Promise<PaginatedItemsViewModel<BoardPreviewDto>> {
    const [boards, totalItems] = await this.boardRepo.findStoryAsync(pageIndex * pageSize, pageSize);
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toBoardsPreview(boards));
  }

  @Get('contribution')
  @ApiOperation({ summary: '착한청맥 데이터 불러오기' })
  @ApiQuery({ name: 'pageIndex', type: Number })
  @ApiQuery({ name: 'pageSize', type: Number })
  @ApiResponse({ status: HttpStatus.OK })
  async getContributionAsync(
    @Query('pageIndex') pageIndex = 0,
    @Query('pageSize') pageSize = 10,
  ): Promise<PaginatedItemsViewModel<BoardPreviewDto>> {
    const [boards, totalItems] = await this.boardRepo.findContributionAsync(pageIndex * pageSize, pageSize);
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toBoardsPreview(boards));
  }

  @Get('media')
  @ApiOperation({ summary: '청맥뉴스 데이터 불러오기' })
  @ApiQuery({ name: 'pageIndex', type: Number })
  @ApiQuery({ name: 'pageSize', type: Number })
  @ApiResponse({ status: HttpStatus.OK })
  async getMediaAsync(
    @Query('pageIndex') pageIndex = 0,
    @Query('pageSize') pageSize = 10,
  ): Promise<PaginatedItemsViewModel<BoardPreviewDto>> {
    const [boards, totalItems] = await this.boardRepo.findMediaAsync(pageIndex * pageSize, pageSize);
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toBoardsPreview(boards));
  }

  @Get('news')
  @ApiOperation({ summary: '연구학회 데이터 불러오기' })
  @ApiQuery({ name: 'pageIndex', type: Number })
  @ApiQuery({ name: 'pageSize', type: Number })
  @ApiResponse({ status: HttpStatus.OK })
  async getNewsAsync(
    @Query('pageIndex') pageIndex = 0,
    @Query('pageSize') pageSize = 10,
  ): Promise<PaginatedItemsViewModel<BoardPreviewDto>> {
    const [boards, totalItems] = await this.boardRepo.findNewsAsync(pageIndex * pageSize, pageSize);
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toBoardsPreview(boards));
  }

  @Get('notice')
  @ApiOperation({ summary: '공지사항 데이터 불러오기' })
  @ApiQuery({ name: 'pageIndex', type: Number })
  @ApiQuery({ name: 'pageSize', type: Number })
  @ApiResponse({ status: HttpStatus.OK })
  async getNoticeAsync(
    @Query('pageIndex') pageIndex = 0,
    @Query('pageSize') pageSize = 10,
  ): Promise<PaginatedItemsViewModel<BoardPreviewDto>> {
    const [boards, totalItems] = await this.boardRepo.findNoticeAsync(pageIndex * pageSize, pageSize);
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toBoardsPreview(boards));
  }

  @Get('contains/subject/type/:searchType')
  @ApiOperation({ summary: 'subject 컬럼에 query 정보를 포함하고 있는 데이터 불러오기' })
  @ApiParam({ name: 'searchType', enum: ['story', 'review'] })
  @ApiQuery({ name: 'query', type: String })
  @ApiQuery({ name: 'pageIndex', type: Number })
  @ApiQuery({ name: 'pageSize', type: Number })
  @ApiResponse({ status: HttpStatus.OK, type: [BoardPreviewDto] })
  async getBoardsContainSubjectAsync(
    @Param('searchType') searchType: 'story' | 'review',
    @Query('query') query: string,
    @Query('pageIndex') pageIndex = 0,
    @Query('pageSize') pageSize = 10,
  ): Promise<PaginatedItemsViewModel<BoardPreviewDto>> {
    const [boards, totalItems] = await this.boardRepo.findContainsBySubjectAsync(
      query,
      searchType,
      pageIndex * pageSize,
      pageSize,
    );
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toBoardsPreview(boards));
  }

  @Get('contains/contents/type/:searchType')
  @ApiOperation({ summary: 'subject 컬럼 or contents 컬럼에 query 정보를 포함하고 있는 데이터 불러오기' })
  @ApiParam({ name: 'searchType', enum: ['story', 'review'] })
  @ApiQuery({ name: 'query', type: String })
  @ApiQuery({ name: 'pageIndex', type: Number })
  @ApiQuery({ name: 'pageSize', type: Number })
  @ApiResponse({ status: HttpStatus.OK, type: [BoardPreviewDto] })
  async getBoardsContainContentsAsync(
    @Param('searchType') searchType: 'story' | 'review',
    @Query('query') query: string,
    @Query('pageIndex') pageIndex = 0,
    @Query('pageSize') pageSize = 10,
  ): Promise<PaginatedItemsViewModel<BoardPreviewDto>> {
    const [boards, totalItems] = await this.boardRepo.findContainsBySubjectAndContentsAsync(
      query,
      searchType,
      pageIndex * pageSize,
      pageSize,
    );
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toBoardsPreview(boards));
  }

  @Post('')
  @ApiOperation({ summary: '게시글 등록' })
  @ApiResponse({ status: HttpStatus.OK, type: BoardDetailDto, description: '새로운 게시글이 등록되었습니다.' })
  async createBoardAsync(@Body() data: CreateBoardInput): Promise<BoardDetailDto> {
    if (!data) {
      throw new BadRequestException('BoardsController.createBoardAsync: 게시글생성 데이터를 찾을 수 없습니다.');
    }

    const member = await this.memberRepo.findBySeqAsync(data.memberSeq);
    if (!member) {
      throw new NotAcceptableException('BoardsController.createBoardAsync: 작성자 데이터를 찾을 수 없습니다.');
    }
    const newEntity = new BoardEntity(
      data.forumId,
      data.cate1,
      member.name,
      data.subject,
      data.contents,
      data.thumbnailUrl,
      data.atthacmentUrl1,
      data.atthacmentName1,
      data.atthacmentUrl2,
      data.atthacmentName2,
      data.atthacmentUrl3,
      data.atthacmentName3,
    );
    const newBoard = await this.boardRepo.createAsync(newEntity);

    if (data.forumId === 'care_postscript') {
      await this.draftRepo.deleteByMemberAndTypeAsync(data.memberSeq, 1);
    } else {
      await this.draftRepo.deleteByMemberAndTypeAsync(data.memberSeq, 0);
    }

    return toBoardDetail(newBoard);
  }

  @Put('')
  @ApiOperation({ summary: '게시글 수정' })
  @ApiResponse({ status: HttpStatus.OK, type: BoardDetailDto, description: '해당 게시글이 수정되었습니다.' })
  async updateBoardAsync(@Body() data: UpdateBoardInput): Promise<BoardDetailDto> {
    if (!data) {
      throw new BadRequestException('BoardsController.updateBoardAsync: 게시글 수정 데이터를 찾을 수 없습니다.');
    }

    const board = await this.boardRepo.findBySeqAsync(data.seq);
    if (!board) {
      throw new NotFoundException('BoardsController.updateBoardAsync: 해당 게시글을 찾을 수 없습니다.');
    }

    board.updateContents(data.forumId, data.cate1, data.subject, data.contents, data.thumbnailUrl);
    await this.boardRepo.updateAsync(board);

    return toBoardDetail(board);
  }

  @Delete('')
  @ApiOperation({ summary: '게시글 삭제' })
  @ApiResponse({ status: HttpStatus.OK, type: Boolean, description: '해당 게시글이 삭제되었습니다.' })
  async deleteBoardAsync(@Body() data: DeleteBoardInput): Promise<boolean> {
    if (!data) {
      throw new BadRequestException('BoardsController.deleteBoardAsync: 게시글삭제 데이터를 찾을 수 없습니다.');
    }
    if (!process.env.BLOB_ATTACHMENT_CONTAINER) {
      throw new ForbiddenException('BoardsController.deleteBoardAsync: blob container name not found');
    }

    const board = await this.boardRepo.findBySeqAsync(data.seq);
    if (!board) {
      throw new NotFoundException('BoardsController.deleteBoardAsync: 해당 게시글을 찾을 수 없습니다.');
    }

    if (board.attfilename1) {
      await this.blobSvc.deleteBlobAsync(process.env.BLOB_ATTACHMENT_CONTAINER, board.attfilename1);
    }
    if (board.attfilename2) {
      await this.blobSvc.deleteBlobAsync(process.env.BLOB_ATTACHMENT_CONTAINER, board.attfilename2);
    }
    if (board.attfilename3) {
      await this.blobSvc.deleteBlobAsync(process.env.BLOB_ATTACHMENT_CONTAINER, board.attfilename3);
    }

    await this.boardRepo.deleteByEntityAsync(board);

    return true;
  }
}
