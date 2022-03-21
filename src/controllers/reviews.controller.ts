import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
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
  CreateBoardInput,
  DeleteBoardInput,
  IncreaseBoardHitInput,
  LikeWithBoardDto,
  PaginatedItemsViewModel,
  UpdateBoardInput,
  UpdateBoardLikesInput,
  WithPrevNext,
} from '../dtosOld';
import { ReviewEntity, ReviewLikeEntity } from '../entities';
import { toLikesWithReview, toReviewDetail, toReviewsHero, toReviewsPreview } from '../extensions';
import { ReviewDraftRepository, ReviewLikeRepository, ReviewRepository } from '../repositories';
import { BlobService } from '../shared/services';

@Controller({
  path: 'reviews',
  version: '2',
})
@ApiTags('Reviews')
export default class ReviewsController {
  constructor(
    private readonly reviewRepo: ReviewRepository,
    private readonly draftRepo: ReviewDraftRepository,
    private readonly likeRepo: ReviewLikeRepository,
    private readonly blobSvc: BlobService,
  ) {}

  @Get('seq/:seq')
  @ApiOperation({ summary: '특정 게시글 데이터 불러오기 by seq' })
  @ApiResponse({ status: HttpStatus.OK, type: BoardDetailDto, description: '200. Success. Returns a board' })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: '404. NotFoundException. Board was not found',
  })
  async getReviewBySeqAsync(@Param('seq') seq: number): Promise<BoardDetailDto> {
    const review = await this.reviewRepo.findByIdAsync(seq);
    if (!review) {
      throw new NotFoundException('ReviewsController.getReviewBySeqAsync: 해당 게시글을 찾을 수 없습니다.');
    }

    return toReviewDetail(review);
  }

  @Get('prev/next/seq/:seq')
  @ApiOperation({ summary: '특정 게시글 데이터 불러오기 by seq with 다음글, 이전글' })
  @ApiResponse({ status: HttpStatus.OK, type: BoardDetailDto })
  async getReviewWithPrevNextAsync(@Param('seq') seq: number): Promise<WithPrevNext<BoardDetailDto>> {
    const res = await this.reviewRepo.findWithPrevNextAsync(seq);

    return {
      prev: res[0] ? toReviewDetail(res[0]) : null,
      current: toReviewDetail(res[1]),
      next: res[2] ? toReviewDetail(res[2]) : null,
    };
  }

  @Get('careReview')
  @ApiOperation({ summary: '치료후기 데이터 불러오기' })
  @ApiQuery({ name: 'pageIndex', type: Number })
  @ApiQuery({ name: 'pageSize', type: Number })
  @ApiResponse({ status: HttpStatus.OK })
  async getReviewsAsync(
    @Query('pageIndex') pageIndex = 0,
    @Query('pageSize') pageSize = 10,
  ): Promise<PaginatedItemsViewModel<BoardPreviewDto>> {
    const [reviews, totalItems] = await this.reviewRepo.findPaginaedAsync(pageIndex * pageSize, pageSize);
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toReviewsPreview(reviews));
  }

  @Get('careReview/hero')
  @ApiOperation({ summary: 'Hero 섹션의 치료후기 데이터 불러오기' })
  @ApiResponse({ status: HttpStatus.OK, type: [BoardHeroDto] })
  async getReviewsHeroAsync(): Promise<BoardHeroDto[]> {
    const [reviews, totalItems] = await this.reviewRepo.findHeroAsync();

    return toReviewsHero(reviews);
  }

  @Get('contains/subject/type/:searchType')
  @ApiOperation({ summary: 'subject 컬럼에 query 정보를 포함하고 있는 데이터 불러오기' })
  @ApiParam({ name: 'searchType', enum: ['story', 'contribution', 'media', 'news', 'notice', 'review'] })
  @ApiQuery({ name: 'query', type: String })
  @ApiQuery({ name: 'pageIndex', type: Number })
  @ApiQuery({ name: 'pageSize', type: Number })
  @ApiResponse({ status: HttpStatus.OK, type: [BoardPreviewDto] })
  async getReviewsContainTitleAsync(
    @Param('searchType') searchType: 'story' | 'contribution' | 'media' | 'news' | 'notice' | 'review',
    @Query('query') query: string,
    @Query('pageIndex') pageIndex = 0,
    @Query('pageSize') pageSize = 10,
  ): Promise<PaginatedItemsViewModel<BoardPreviewDto>> {
    const [reviews, totalItems] = await this.reviewRepo.findContainsByTitleAsync(query, pageIndex * pageSize, pageSize);
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toReviewsPreview(reviews));
  }

  @Get('contains/contents/type/:searchType')
  @ApiOperation({ summary: 'contents 컬럼에 query 정보를 포함하고 있는 데이터 불러오기' })
  @ApiParam({ name: 'searchType', enum: ['story', 'contribution', 'media', 'news', 'notice', 'review'] })
  @ApiQuery({ name: 'query', type: String })
  @ApiQuery({ name: 'pageIndex', type: Number })
  @ApiQuery({ name: 'pageSize', type: Number })
  @ApiResponse({ status: HttpStatus.OK, type: [BoardPreviewDto] })
  async getReviewsContainContentsAsync(
    @Param('searchType') searchType: 'story' | 'contribution' | 'media' | 'news' | 'notice' | 'review',
    @Query('query') query: string,
    @Query('pageIndex') pageIndex = 0,
    @Query('pageSize') pageSize = 10,
  ): Promise<PaginatedItemsViewModel<BoardPreviewDto>> {
    const [reviews, totalItems] = await this.reviewRepo.findContainsByContentsAsync(
      query,
      pageIndex * pageSize,
      pageSize,
    );
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toReviewsPreview(reviews));
  }

  @Get('contains/both/type/:searchType')
  @ApiOperation({ summary: 'subject 컬럼 or contents 컬럼에 query 정보를 포함하고 있는 데이터 불러오기' })
  @ApiParam({ name: 'searchType', enum: ['story', 'contribution', 'media', 'news', 'notice', 'review'] })
  @ApiQuery({ name: 'query', type: String })
  @ApiQuery({ name: 'pageIndex', type: Number })
  @ApiQuery({ name: 'pageSize', type: Number })
  @ApiResponse({ status: HttpStatus.OK, type: [BoardPreviewDto] })
  async getReviewsContainBothAsync(
    @Param('searchType') searchType: 'story' | 'contribution' | 'media' | 'news' | 'notice' | 'review',
    @Query('query') query: string,
    @Query('pageIndex') pageIndex = 0,
    @Query('pageSize') pageSize = 10,
  ): Promise<PaginatedItemsViewModel<BoardPreviewDto>> {
    const [reviews, totalItems] = await this.reviewRepo.findContainsByTitleAndContentsAsync(
      query,
      pageIndex * pageSize,
      pageSize,
    );
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toReviewsPreview(reviews));
  }

  @Get('likes/member/:memberSeq')
  @ApiOperation({ summary: '좋아요 정보 불러오기 by member seq' })
  @ApiResponse({ status: HttpStatus.OK, type: [LikeWithBoardDto] })
  async getLikesByUserIdAsync(@Param('memberSeq') memberSeq: number): Promise<LikeWithBoardDto[]> {
    const [likes, totalItems] = await this.likeRepo.findByUserIdAsync(memberSeq, true);

    return toLikesWithReview(likes);
  }

  @Post('')
  @ApiOperation({ summary: '게시글 등록' })
  @ApiResponse({ status: HttpStatus.OK, type: BoardDetailDto, description: '새로운 게시글이 등록되었습니다.' })
  async createReviewAsync(@Body() data: CreateBoardInput): Promise<BoardDetailDto> {
    if (!data) {
      throw new BadRequestException('ReviewsController.createReviewAsync: 게시글생성 데이터를 찾을 수 없습니다.');
    }
    if (data.forumId !== 'care_postscript') {
      throw new BadRequestException('ReviewsController.createReviewAsync: 청맥더하기 생성 요청이 발견되었습니다.');
    }

    const newEntity = new ReviewEntity(
      data.subject,
      data.contents,
      data.preview!,
      data.patientName!,
      data.isHero ? data.isHero : false,
      data.thumbnailUrl,
      data.thumbnailMobileUrl,
      data.detailUrl,
      data.detailVideoUrl,
      data.detailVideoPreviewTimeS,
      data.heroUrl,
      data.heroDescription,
    );
    const review = await this.reviewRepo.createAsync(newEntity);

    await this.draftRepo.deleteByUserIdAsync(data.memberSeq);

    return toReviewDetail(review);
  }

  @Put('')
  @ApiOperation({ summary: '게시글 수정' })
  @ApiResponse({ status: HttpStatus.OK, type: BoardDetailDto, description: '해당 게시글이 수정되었습니다.' })
  async updateReviewAsync(@Body() data: UpdateBoardInput): Promise<BoardDetailDto> {
    if (!data) {
      throw new BadRequestException('ReviewsController.updateReviewAsync: 게시글 수정 데이터를 찾을 수 없습니다.');
    }
    if (data.forumId !== 'care_postscript') {
      throw new BadRequestException('ReviewsController.updateReviewAsync: 청맥더하기 수정 요청이 발견되었습니다.');
    }

    const review = await this.reviewRepo.findByIdAsync(data.seq);
    if (!review) {
      throw new NotFoundException('ReviewsController.updateReviewAsync: 해당 게시글을 찾을 수 없습니다.');
    }

    review.updateContents(
      data.subject,
      data.contents,
      data.preview!,
      data.patientName!,
      data.thumbnailUrl,
      data.thumbnailMobileUrl,
      data.detailUrl,
      data.detailVideoUrl,
      data.detailVideoPreviewTimeS,
      data.heroUrl,
      data.heroDescription,
      data.isHero,
    );
    await this.reviewRepo.updateAsync(review);

    return toReviewDetail(review);
  }

  @Put('increase/hit')
  @ApiOperation({ summary: '게시글 조회수 올리기' })
  @ApiResponse({ status: HttpStatus.OK, type: Boolean, description: '해당 게시글의 조회수가 올라갔습니다.' })
  async updateReviewHitAsync(@Body() data: IncreaseBoardHitInput): Promise<boolean> {
    if (!data) {
      throw new BadRequestException(
        'ReviewsController.updateReviewHitAsync: 게시글 조회수 수정 데이터를 찾을 수 없습니다.',
      );
    }

    const review = await this.reviewRepo.findByIdAsync(data.seq);
    if (!review) {
      throw new NotFoundException('ReviewsController.updateReviewHitAsync: 해당 게시글을 찾을 수 없습니다.');
    }

    review.increaseHit();
    await this.reviewRepo.updateAsync(review);

    return true;
  }

  @Put('likes')
  @ApiOperation({ summary: '게시글 좋아요 카운트 수정' })
  @ApiResponse({ status: HttpStatus.OK, type: Boolean, description: '해당 게시글의 좋아요 정보가 수정되었습니다.' })
  async updateReviewLikesAsync(@Body() data: UpdateBoardLikesInput): Promise<boolean> {
    if (!data) {
      throw new BadRequestException(
        'ReviewsController.updateReviewLikesAsync: 게시글 조회수 수정 데이터를 찾을 수 없습니다.',
      );
    }

    const review = await this.reviewRepo.findByIdAsync(data.boardSeq);
    if (!review) {
      throw new NotFoundException('ReviewsController.updateReviewLikesAsync: 해당 게시글을 찾을 수 없습니다.');
    }

    review.updateLikes(data.type);
    await this.reviewRepo.updateAsync(review);

    if (data.memberSeq) {
      await this.likeRepo.updateByReviewAndUserIdAsync(data.type === 'increase', data.boardSeq, data.memberSeq);
    }

    return true;
  }

  @Delete('')
  @ApiOperation({ summary: '게시글 삭제' })
  @ApiResponse({ status: HttpStatus.OK, type: Boolean, description: '해당 게시글이 삭제되었습니다.' })
  async deleteReviewAsync(@Body() data: DeleteBoardInput): Promise<boolean> {
    if (!data) {
      throw new BadRequestException('ReviewsController.deleteReviewAsync: 게시글삭제 데이터를 찾을 수 없습니다.');
    }

    const review = await this.reviewRepo.findByIdAsync(data.seq);
    if (!review) {
      throw new NotFoundException('ReviewsController.deleteReviewAsync: 해당 게시글을 찾을 수 없습니다.');
    }

    await this.reviewRepo.deleteByEntityAsync(review);

    return true;
  }
}
