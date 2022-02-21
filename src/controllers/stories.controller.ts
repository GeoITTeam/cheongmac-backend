import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  ForbiddenException,
  Get,
  HttpStatus,
  NotFoundException,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { ApiOperation, ApiParam, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { StoryTypeDto } from '../dtos';
import {
  BoardDetailDto,
  BoardPreviewDto,
  CreateBoardInput,
  DeleteBoardInput,
  IncreaseBoardHitInput,
  PaginatedItemsViewModel,
  UpdateBoardInput,
  WithPrevNext,
} from '../dtosOld';
import { convertTypeFromValueOld, StoryAttachmentEntity, StoryEntity } from '../entities';
import { toStoryDetail, toStoryType, toStoriesPreview } from '../extensions';
import { StoryAttachmentRepository, StoryDraftRepository, StoryRepository } from '../repositories';
import { BlobService } from '../shared/services';

@Controller({
  path: 'stories',
  version: '2',
})
@ApiTags('Stories')
export default class StoriesController {
  constructor(
    private readonly storyRepo: StoryRepository,
    private readonly attachmentRepo: StoryAttachmentRepository,
    private readonly draftRepo: StoryDraftRepository,
    private readonly blobSvc: BlobService,
  ) {}

  @Get('seq/:seq')
  @ApiOperation({ summary: '특정 게시글 데이터 불러오기 by seq' })
  @ApiResponse({ status: HttpStatus.OK, type: BoardDetailDto, description: '200. Success. Returns a board' })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: '404. NotFoundException. Board was not found',
  })
  async getStoryBySeqAsync(@Param('seq') seq: number): Promise<BoardDetailDto> {
    const story = await this.storyRepo.findByIdAsync(seq);
    if (!story) {
      throw new NotFoundException('StoriesController.getStoryBySeqAsync: 해당 게시글을 찾을 수 없습니다.');
    }

    return toStoryDetail(story);
  }

  @Get('prev/next/seq/:seq')
  @ApiOperation({ summary: '특정 게시글 데이터 불러오기 by seq with 다음글, 이전글' })
  @ApiResponse({ status: HttpStatus.OK, type: BoardDetailDto })
  async getStoryWithPrevNextAsync(@Param('seq') seq: number): Promise<WithPrevNext<BoardDetailDto>> {
    const res = await this.storyRepo.findWithPrevNextAsync(seq);

    return {
      prev: res[0] ? toStoryDetail(res[0]) : null,
      current: toStoryDetail(res[1]),
      next: res[2] ? toStoryDetail(res[2]) : null,
    };
  }

  @Get('story')
  @ApiOperation({ summary: '청맥이야기 데이터 불러오기 (공지사항, 착한청맥, 청맥뉴스, 연구학회)' })
  @ApiQuery({ name: 'pageIndex', type: Number })
  @ApiQuery({ name: 'pageSize', type: Number })
  @ApiResponse({ status: HttpStatus.OK })
  async getStoriesAsync(
    @Query('pageIndex') pageIndex = 0,
    @Query('pageSize') pageSize = 10,
  ): Promise<PaginatedItemsViewModel<BoardPreviewDto>> {
    const [stories, totalItems] = await this.storyRepo.findPaginaedAsync(pageIndex * pageSize, pageSize);
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toStoriesPreview(stories));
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
    const [stories, totalItems] = await this.storyRepo.findContributionAsync(pageIndex * pageSize, pageSize);
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toStoriesPreview(stories));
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
    const [stories, totalItems] = await this.storyRepo.findMediaAsync(pageIndex * pageSize, pageSize);
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toStoriesPreview(stories));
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
    const [stories, totalItems] = await this.storyRepo.findStudiesAsync(pageIndex * pageSize, pageSize);
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toStoriesPreview(stories));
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
    const [stories, totalItems] = await this.storyRepo.findNoticeAsync(pageIndex * pageSize, pageSize);
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toStoriesPreview(stories));
  }

  @Get('contains/subject/type/:searchType')
  @ApiOperation({ summary: 'subject 컬럼에 query 정보를 포함하고 있는 데이터 불러오기' })
  @ApiParam({ name: 'searchType', enum: ['story', 'contribution', 'media', 'news', 'notice', 'review'] })
  @ApiQuery({ name: 'query', type: String })
  @ApiQuery({ name: 'pageIndex', type: Number })
  @ApiQuery({ name: 'pageSize', type: Number })
  @ApiResponse({ status: HttpStatus.OK, type: [BoardPreviewDto] })
  async getStoriesContainTitleAsync(
    @Param('searchType') searchType: 'story' | 'contribution' | 'media' | 'news' | 'notice' | 'review',
    @Query('query') query: string,
    @Query('pageIndex') pageIndex = 0,
    @Query('pageSize') pageSize = 10,
  ): Promise<PaginatedItemsViewModel<BoardPreviewDto>> {
    const [stories, totalItems] = await this.storyRepo.findContainsByTitleAsync(
      query,
      searchType !== 'story' && searchType !== 'review'
        ? (searchType as 'notices' | 'studies' | 'media' | 'contribution')
        : undefined,
      pageIndex * pageSize,
      pageSize,
    );
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toStoriesPreview(stories));
  }

  @Get('contains/contents/type/:searchType')
  @ApiOperation({ summary: 'contents 컬럼에 query 정보를 포함하고 있는 데이터 불러오기' })
  @ApiParam({ name: 'searchType', enum: ['story', 'contribution', 'media', 'news', 'notice', 'review'] })
  @ApiQuery({ name: 'query', type: String })
  @ApiQuery({ name: 'pageIndex', type: Number })
  @ApiQuery({ name: 'pageSize', type: Number })
  @ApiResponse({ status: HttpStatus.OK, type: [BoardPreviewDto] })
  async getStoriesContainContentsAsync(
    @Param('searchType') searchType: 'story' | 'contribution' | 'media' | 'news' | 'notice' | 'review',
    @Query('query') query: string,
    @Query('pageIndex') pageIndex = 0,
    @Query('pageSize') pageSize = 10,
  ): Promise<PaginatedItemsViewModel<BoardPreviewDto>> {
    const [stories, totalItems] = await this.storyRepo.findContainsByContentsAsync(
      query,
      searchType !== 'story' && searchType !== 'review'
        ? (searchType as 'notices' | 'studies' | 'media' | 'contribution')
        : undefined,
      pageIndex * pageSize,
      pageSize,
    );
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toStoriesPreview(stories));
  }

  @Get('contains/both/type/:searchType')
  @ApiOperation({ summary: 'subject 컬럼 or contents 컬럼에 query 정보를 포함하고 있는 데이터 불러오기' })
  @ApiParam({ name: 'searchType', enum: ['story', 'contribution', 'media', 'news', 'notice', 'review'] })
  @ApiQuery({ name: 'query', type: String })
  @ApiQuery({ name: 'pageIndex', type: Number })
  @ApiQuery({ name: 'pageSize', type: Number })
  @ApiResponse({ status: HttpStatus.OK, type: [BoardPreviewDto] })
  async getStoriesContainBothAsync(
    @Param('searchType') searchType: 'story' | 'contribution' | 'media' | 'news' | 'notice' | 'review',
    @Query('query') query: string,
    @Query('pageIndex') pageIndex = 0,
    @Query('pageSize') pageSize = 10,
  ): Promise<PaginatedItemsViewModel<BoardPreviewDto>> {
    const [stories, totalItems] = await this.storyRepo.findContainsByTitleAndContentsAsync(
      query,
      searchType !== 'story' && searchType !== 'review'
        ? (searchType as 'notices' | 'studies' | 'media' | 'contribution')
        : undefined,
      pageIndex * pageSize,
      pageSize,
    );
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toStoriesPreview(stories));
  }

  @Get('check/new/last')
  @ApiOperation({ summary: '마지막 new 태그된 게시글의 type 불러오기' })
  @ApiResponse({ status: HttpStatus.OK, type: StoryTypeDto })
  async getLastNewStory(): Promise<StoryTypeDto> {
    const [stories, totalItems] = await this.storyRepo.findNewAsync();

    return toStoryType(stories.length > 0 ? stories[0] : undefined);
  }

  @Post('')
  @ApiOperation({ summary: '게시글 등록' })
  @ApiResponse({ status: HttpStatus.OK, type: BoardDetailDto, description: '새로운 게시글이 등록되었습니다.' })
  async createStoryAsync(@Body() data: CreateBoardInput): Promise<BoardDetailDto> {
    if (!data) {
      throw new BadRequestException('StoriesController.createStoryAsync: 게시글생성 데이터를 찾을 수 없습니다.');
    }
    if (data.forumId === 'care_postscript') {
      throw new BadRequestException('StoriesController.createStoryAsync: 치료후기 생성 요청이 발견되었습니다.');
    }

    const newEntity = new StoryEntity(
      convertTypeFromValueOld(data.forumId),
      data.cate1 === 0 ? 1 : data.cate1,
      data.subject,
      data.contents,
      data.thumbnailUrl,
      data.thumbnailMobileUrl,
      data.detailUrl,
      data.patientName,
    );
    const newStory = await this.storyRepo.createAsync(newEntity);

    // TODO: 최적화 필요 (DTO 에서 attachments 를 array 형태로 받아오는게 좋을 것 같음)
    if (data.atthacmentUrl1) {
      const newAEntity = new StoryAttachmentEntity(newStory.id, data.atthacmentUrl1);
      await this.attachmentRepo.createAsync(newAEntity);
    }
    if (data.atthacmentUrl2) {
      const newAEntity = new StoryAttachmentEntity(newStory.id, data.atthacmentUrl2);
      await this.attachmentRepo.createAsync(newAEntity);
    }
    if (data.atthacmentUrl3) {
      const newAEntity = new StoryAttachmentEntity(newStory.id, data.atthacmentUrl3);
      await this.attachmentRepo.createAsync(newAEntity);
    }

    await this.draftRepo.deleteByUserIdAsync(data.memberSeq);

    return toStoryDetail(newStory);
  }

  @Put('')
  @ApiOperation({ summary: '게시글 수정' })
  @ApiResponse({ status: HttpStatus.OK, type: BoardDetailDto, description: '해당 게시글이 수정되었습니다.' })
  async updateStoryAsync(@Body() data: UpdateBoardInput): Promise<BoardDetailDto> {
    if (!data) {
      throw new BadRequestException('StoriesController.updateStoryAsync: 게시글 수정 데이터를 찾을 수 없습니다.');
    }
    if (data.forumId === 'care_postscript') {
      throw new BadRequestException('StoriesController.updateStoryAsync: 치료후기 수정 요청이 발견되었습니다.');
    }

    const story = await this.storyRepo.findByIdAsync(data.seq);
    if (!story) {
      throw new NotFoundException('StoriesController.updateStoryAsync: 해당 게시글을 찾을 수 없습니다.');
    }

    story.updateContents(
      convertTypeFromValueOld(data.forumId),
      data.cate1 === 0 ? 1 : data.cate1,
      data.subject,
      data.contents,
      data.thumbnailUrl,
      data.thumbnailMobileUrl,
      data.detailUrl,
      data.patientName,
      data.isNew,
    );
    await this.storyRepo.updateAsync(story);

    return toStoryDetail(story);
  }

  @Put('increase/hit')
  @ApiOperation({ summary: '게시글 조회수 올리기' })
  @ApiResponse({ status: HttpStatus.OK, type: Boolean, description: '해당 게시글의 조회수가 올라갔습니다.' })
  async updateStoryHitAsync(@Body() data: IncreaseBoardHitInput): Promise<boolean> {
    if (!data) {
      throw new BadRequestException(
        'StoriesController.updateStoryHitAsync: 게시글 조회수 수정 데이터를 찾을 수 없습니다.',
      );
    }

    const story = await this.storyRepo.findByIdAsync(data.seq);
    if (!story) {
      throw new NotFoundException('StoriesController.updateStoryHitAsync: 해당 게시글을 찾을 수 없습니다.');
    }

    story.increaseHit();
    await this.storyRepo.updateAsync(story);

    return true;
  }

  @Delete('')
  @ApiOperation({ summary: '게시글 삭제' })
  @ApiResponse({ status: HttpStatus.OK, type: Boolean, description: '해당 게시글이 삭제되었습니다.' })
  async deleteStoryAsync(@Body() data: DeleteBoardInput): Promise<boolean> {
    if (!data) {
      throw new BadRequestException('StoriesController.deleteStoryAsync: 게시글삭제 데이터를 찾을 수 없습니다.');
    }
    if (!process.env.BLOB_ATTACHMENT_CONTAINER) {
      throw new ForbiddenException('StoriesController.deleteStoryAsync: blob container name not found');
    }

    const story = await this.storyRepo.findByIdAsync(data.seq);
    if (!story) {
      throw new NotFoundException('StoriesController.deleteStoryAsync: 해당 게시글을 찾을 수 없습니다.');
    }

    const [attachments, totalItems] = await this.attachmentRepo.findByStoryIdAsync(data.seq);
    attachments.forEach(async (attachment) => {
      await this.blobSvc.deleteBlobAsync(process.env.BLOB_ATTACHMENT_CONTAINER!, attachment.attachmentFilename);
    });

    await this.storyRepo.deleteByEntityAsync(story);

    return true;
  }
}
