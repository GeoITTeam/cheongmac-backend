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
  BoardHeroDto,
  BoardPreviewDto,
  BoardTempDetailDto,
  BoardTempPreviewDto,
  CreateBoardInput,
  CreateBoardTempInput,
  DeleteBoardInput,
  DeleteBoardTempInput,
  IncreaseBoardHitInput,
  LikeWithBoardDto,
  PaginatedItemsViewModel,
  UpdateBoardInput,
  UpdateBoardLikesInput,
  UpdateBoardTempInput,
  WithPrevNext,
} from '../dtosOld';
import { BoardEntity, BoardTempEntity } from '../entitiesOld';
import {
  toBoardDetail,
  toBoardsHero,
  toBoardsPreview,
  toBoardTempDetail,
  toBoardsTempPreview,
  toLikesWithBoard,
} from '../extensionsOld';
import {
  BoardRepositoryOld,
  BoardDraftRepositoryOld,
  BoardTempRepositoryOld,
  LikeRepositoryOld,
  MemberRepositoryOld,
} from '../repositoriesOld';
import { BlobService } from '../shared/services';

@Controller({
  path: 'Boards',
  version: '1',
})
@ApiTags('Boards')
export default class BoardsController {
  constructor(
    private readonly boardRepo: BoardRepositoryOld,
    private readonly draftRepo: BoardDraftRepositoryOld,
    private readonly memberRepo: MemberRepositoryOld,
    private readonly tempRepo: BoardTempRepositoryOld,
    private readonly likeRepo: LikeRepositoryOld,
    private readonly blobSvc: BlobService,
  ) {}

  /*
  @Get('')
  @ApiOperation({ summary: '모든 게시판 데이터 불러오기' })
  @ApiResponse({ status: HttpStatus.OK, type: [BoardPreviewDto] })
  async getAllBoardsAsync(): Promise<BoardPreviewDto[]> {
    const boards = await this.boardRepo.findAllAsync();
    return toBoardsPreview(boards);
  }
  */

  @Get('seq/:seq')
  @ApiOperation({ summary: '특정 게시글 데이터 불러오기 by seq' })
  @ApiResponse({ status: HttpStatus.OK, type: BoardDetailDto, description: '200. Success. Returns a board' })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: '404. NotFoundException. Board was not found',
  })
  async getBoardBySeqAsync(@Param('seq') seq: number): Promise<BoardDetailDto> {
    const board = await this.boardRepo.findBySeqAsync(seq);
    if (!board) {
      throw new NotFoundException('BoardsController.getBoardBySeqAsync: 해당 게시글을 찾을 수 없습니다.');
    }

    return toBoardDetail(board);
  }

  @Get('prev/next/seq/:seq')
  @ApiOperation({ summary: '특정 게시글 데이터 불러오기 by seq with 다음글, 이전글' })
  @ApiResponse({ status: HttpStatus.OK, type: BoardDetailDto })
  async getBoardWithPrevNextAsync(@Param('seq') seq: number): Promise<WithPrevNext<BoardDetailDto>> {
    const res = await this.boardRepo.findWithPrevNextAsync(seq);

    return {
      prev: res[0] ? toBoardDetail(res[0]) : null,
      current: toBoardDetail(res[1]),
      next: res[2] ? toBoardDetail(res[2]) : null,
    };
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

  @Get('careReview/hero')
  @ApiOperation({ summary: 'Hero 섹션의 치료후기 데이터 불러오기' })
  @ApiResponse({ status: HttpStatus.OK, type: [BoardHeroDto] })
  async getCareReviewHeroAsync(): Promise<BoardHeroDto[]> {
    const boards = await this.boardRepo.findCareReviewHeroAsync();

    return toBoardsHero(boards);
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

  @Get('contains/name/type/:searchType')
  @ApiOperation({ summary: 'name 컬럼에 query 정보를 포함하고 있는 데이터 불러오기' })
  @ApiParam({ name: 'searchType', enum: ['story', 'contribution', 'media', 'news', 'notice', 'review'] })
  @ApiQuery({ name: 'query', type: String })
  @ApiQuery({ name: 'pageIndex', type: Number })
  @ApiQuery({ name: 'pageSize', type: Number })
  @ApiResponse({ status: HttpStatus.OK, type: [BoardPreviewDto] })
  async getBoardsContainNameAsync(
    @Param('searchType') searchType: 'story' | 'contribution' | 'media' | 'news' | 'notice' | 'review',
    @Query('query') query: string,
    @Query('pageIndex') pageIndex = 0,
    @Query('pageSize') pageSize = 10,
  ): Promise<PaginatedItemsViewModel<BoardPreviewDto>> {
    const [boards, totalItems] = await this.boardRepo.findContainsByNameAsync(
      query,
      searchType,
      pageIndex * pageSize,
      pageSize,
    );
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toBoardsPreview(boards));
  }

  @Get('contains/subject/type/:searchType')
  @ApiOperation({ summary: 'subject 컬럼에 query 정보를 포함하고 있는 데이터 불러오기' })
  @ApiParam({ name: 'searchType', enum: ['story', 'contribution', 'media', 'news', 'notice', 'review'] })
  @ApiQuery({ name: 'query', type: String })
  @ApiQuery({ name: 'pageIndex', type: Number })
  @ApiQuery({ name: 'pageSize', type: Number })
  @ApiResponse({ status: HttpStatus.OK, type: [BoardPreviewDto] })
  async getBoardsContainSubjectAsync(
    @Param('searchType') searchType: 'story' | 'contribution' | 'media' | 'news' | 'notice' | 'review',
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
  @ApiOperation({ summary: 'contents 컬럼에 query 정보를 포함하고 있는 데이터 불러오기' })
  @ApiParam({ name: 'searchType', enum: ['story', 'contribution', 'media', 'news', 'notice', 'review'] })
  @ApiQuery({ name: 'query', type: String })
  @ApiQuery({ name: 'pageIndex', type: Number })
  @ApiQuery({ name: 'pageSize', type: Number })
  @ApiResponse({ status: HttpStatus.OK, type: [BoardPreviewDto] })
  async getBoardsContainContentsAsync(
    @Param('searchType') searchType: 'story' | 'contribution' | 'media' | 'news' | 'notice' | 'review',
    @Query('query') query: string,
    @Query('pageIndex') pageIndex = 0,
    @Query('pageSize') pageSize = 10,
  ): Promise<PaginatedItemsViewModel<BoardPreviewDto>> {
    const [boards, totalItems] = await this.boardRepo.findContainsByContentsAsync(
      query,
      searchType,
      pageIndex * pageSize,
      pageSize,
    );
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toBoardsPreview(boards));
  }

  @Get('contains/both/type/:searchType')
  @ApiOperation({ summary: 'subject 컬럼 or contents 컬럼에 query 정보를 포함하고 있는 데이터 불러오기' })
  @ApiParam({ name: 'searchType', enum: ['story', 'contribution', 'media', 'news', 'notice', 'review'] })
  @ApiQuery({ name: 'query', type: String })
  @ApiQuery({ name: 'pageIndex', type: Number })
  @ApiQuery({ name: 'pageSize', type: Number })
  @ApiResponse({ status: HttpStatus.OK, type: [BoardPreviewDto] })
  async getBoardsContainBothAsync(
    @Param('searchType') searchType: 'story' | 'contribution' | 'media' | 'news' | 'notice' | 'review',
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

  @Get('temp/seq/:seq')
  @ApiOperation({ summary: '특정 게시글 데이터 불러오기 by seq' })
  @ApiResponse({ status: HttpStatus.OK, type: BoardTempDetailDto })
  async getBoardTempBySeqAsync(@Param('seq') seq: number): Promise<BoardTempDetailDto> {
    const temp = await this.tempRepo.findBySeqAsync(seq);
    if (!temp) {
      throw new NotFoundException('BoardsController.getBoardTempBySeqAsyn: 해당 게시글을 찾을 수 없습니다.');
    }

    return toBoardTempDetail(temp);
  }

  @Get('temp/story/member/:memberSeq')
  @ApiOperation({ summary: '청맥이야기 임시저장된 게시글 불러오기 by member seq' })
  @ApiResponse({ status: HttpStatus.OK, type: [BoardTempPreviewDto] })
  async getStoryTempsByMemberSeqAsync(@Param('memberSeq') memberSeq: number): Promise<BoardTempPreviewDto[]> {
    const temps = await this.tempRepo.findByMemberAndTypeAsync(memberSeq, 0);

    return toBoardsTempPreview(temps);
  }

  @Get('temp/review/member/:memberSeq')
  @ApiOperation({ summary: '치료후기 임시저장된 게시글 불러오기 by member seq' })
  @ApiResponse({ status: HttpStatus.OK, type: [BoardTempPreviewDto] })
  async getReviewTempsByMemberSeqAsync(@Param('memberSeq') memberSeq: number): Promise<BoardTempPreviewDto[]> {
    const temps = await this.tempRepo.findByMemberAndTypeAsync(memberSeq, 1);

    return toBoardsTempPreview(temps);
  }

  @Get('likes/member/:memberSeq')
  @ApiOperation({ summary: '좋아요 정보 불러오기 by member seq' })
  @ApiResponse({ status: HttpStatus.OK, type: [LikeWithBoardDto] })
  async getLikesByMemberSeqAsync(@Param('memberSeq') memberSeq: number): Promise<LikeWithBoardDto[]> {
    const likes = await this.likeRepo.findByMemberSeqAsync(memberSeq, true);

    return toLikesWithBoard(likes);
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
      data.thumbnailMobileUrl,
      data.heroDescription,
      data.heroUrl,
      data.detailUrl,
      data.preview,
      data.isHero,
      data.patientName,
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

  @Post('temp')
  @ApiOperation({ summary: '게시글 임시등록' })
  @ApiResponse({ status: HttpStatus.OK, type: BoardTempDetailDto, description: '새로운 게시글이 등록되었습니다.' })
  async createBoardTempAsync(@Body() data: CreateBoardTempInput): Promise<BoardTempDetailDto> {
    if (!data) {
      throw new BadRequestException('BoardsController.createBoardTempAsync: 게시글생성 데이터를 찾을 수 없습니다.');
    }

    const member = await this.memberRepo.findBySeqAsync(data.memberSeq);
    if (!member) {
      throw new NotAcceptableException('BoardsController.createBoardTempAsync: 작성자 데이터를 찾을 수 없습니다.');
    }

    // @ts-ignore; Invalid type error
    const newEntity = new BoardTempEntity(data.memberSeq, data.type, data.subject, data.contents);
    const newTemp = await this.tempRepo.createAsync(newEntity);

    return toBoardTempDetail(newTemp);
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

    board.updateContents(
      data.forumId,
      data.cate1,
      data.subject,
      data.contents,
      data.preview,
      data.thumbnailUrl,
      data.thumbnailMobileUrl,
      data.heroDescription,
      data.heroUrl,
      data.detailUrl,
      data.isNew,
      data.isHero,
      data.patientName,
    );
    await this.boardRepo.updateAsync(board);

    return toBoardDetail(board);
  }

  @Put('temp')
  @ApiOperation({ summary: '임시등록된 게시글 수정' })
  @ApiResponse({ status: HttpStatus.OK, type: BoardTempDetailDto, description: '해당 게시글이 수정되었습니다.' })
  async updateBoardTempAsync(@Body() data: UpdateBoardTempInput): Promise<BoardTempDetailDto> {
    if (!data) {
      throw new BadRequestException('BoardsController.updateBoardTempAsync: 게시글 수정 데이터를 찾을 수 없습니다.');
    }

    const temp = await this.tempRepo.findBySeqAsync(data.seq);
    if (!temp) {
      throw new NotFoundException('BoardsController.updateBoardTempAsync: 해당 게시글을 찾을 수 없습니다.');
    }

    temp.updateInfo(data.subject, data.contents);
    await this.tempRepo.updateAsync(temp);

    return toBoardTempDetail(temp);
  }

  @Put('increase/hit')
  @ApiOperation({ summary: '게시글 조회수 올리기' })
  @ApiResponse({ status: HttpStatus.OK, type: Boolean, description: '해당 게시글의 조회수가 올라갔습니다.' })
  async updateBoardHitAsync(@Body() data: IncreaseBoardHitInput): Promise<boolean> {
    if (!data) {
      throw new BadRequestException(
        'BoardsController.updateBoardHitAsync: 게시글 조회수 수정 데이터를 찾을 수 없습니다.',
      );
    }

    const board = await this.boardRepo.findBySeqAsync(data.seq);
    if (!board) {
      throw new NotFoundException('BoardsController.updateBoardHitAsync: 해당 게시글을 찾을 수 없습니다.');
    }

    board.increaseHit();
    await this.boardRepo.updateAsync(board);

    return true;
  }

  @Put('likes')
  @ApiOperation({ summary: '게시글 좋아요 카운트 수정' })
  @ApiResponse({ status: HttpStatus.OK, type: Boolean, description: '해당 게시글의 좋아요 정보가 수정되었습니다.' })
  async updateBoardLikesAsync(@Body() data: UpdateBoardLikesInput): Promise<boolean> {
    if (!data) {
      throw new BadRequestException(
        'BoardsController.updateBoardLikesAsync: 게시글 조회수 수정 데이터를 찾을 수 없습니다.',
      );
    }

    const board = await this.boardRepo.findBySeqAsync(data.boardSeq);
    if (!board) {
      throw new NotFoundException('BoardsController.updateBoardLikesAsync: 해당 게시글을 찾을 수 없습니다.');
    }

    board.updateLikes(data.type);
    await this.boardRepo.updateAsync(board);

    if (data.memberSeq) {
      await this.likeRepo.updateByBoardAndMemberSeqAsync(data.type === 'increase', data.memberSeq, data.boardSeq);
    }

    return true;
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

    board.setDeleted();
    await this.boardRepo.updateAsync(board);

    return true;
  }

  @Delete('temp')
  @ApiOperation({ summary: '임시저장된 게시글 삭제' })
  @ApiResponse({ status: HttpStatus.OK, type: Boolean, description: '해당 게시글이 삭제되었습니다.' })
  async deleteBoardTempAsync(@Body() data: DeleteBoardTempInput): Promise<boolean> {
    if (!data) {
      throw new BadRequestException('BoardsController.deleteBoardTempAsync: 게시글삭제 데이터를 찾을 수 없습니다.');
    }

    const temp = await this.tempRepo.findBySeqAsync(data.seq);
    if (!temp) {
      throw new NotFoundException('BoardsController.deleteBoardTempAsync: 해당 게시글을 찾을 수 없습니다.');
    }

    await this.tempRepo.deleteByEntityAsync(temp);

    return true;
  }
}
