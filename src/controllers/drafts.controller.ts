import { BadRequestException, Body, Controller, Get, HttpStatus, Param, Post } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AutoSaveDraftInput, DraftDetailDto } from '../dtosOld';
import { StoryDraftEntity } from '../entities';
import { toStoryDraftDetail } from '../extensions';
import { StoryDraftRepository } from '../repositories';

@Controller({
  path: 'drafts',
  version: '2',
})
@ApiTags('Drafts')
export default class DraftsController {
  constructor(private readonly draftStoryRepo: StoryDraftRepository) {}

  @Get('story/member/:seq')
  @ApiOperation({ summary: '청맥이야기 자동저장된 게시글 불러오기 by member seq' })
  @ApiResponse({ status: HttpStatus.OK, type: DraftDetailDto })
  async getStoryDraftByUserIdAsync(@Param('seq') seq: number): Promise<DraftDetailDto | undefined> {
    const draft = await this.draftStoryRepo.findByUserIdAsync(seq);
    if (!draft) {
      return undefined;
    }

    return toStoryDraftDetail(draft);
  }

  @Post('autoSave/story')
  @ApiOperation({ summary: '게시글 자동저장' })
  @ApiResponse({ status: HttpStatus.OK, type: DraftDetailDto, description: '게시글이 임시저장 되었습니다.' })
  async autoSaveStoryAsync(@Body() data: AutoSaveDraftInput): Promise<DraftDetailDto> {
    if (!data) {
      throw new BadRequestException('DraftsController.autoSaveStoryAsync: 임시저장 데이터를 찾을 수 없습니다.');
    }

    const existing = await this.draftStoryRepo.findByUserIdAsync(+data.memberSeq);
    if (existing) {
      const updated = await this.updateDraftStoryAsync(data, existing);
      return toStoryDraftDetail(updated);
    }

    const newDraft = await this.createDraftStoryAsync(data);
    return toStoryDraftDetail(newDraft);
  }

  private async createDraftStoryAsync(data: AutoSaveDraftInput): Promise<StoryDraftEntity> {
    const newEntity = new StoryDraftEntity(+data.memberSeq, data.contents);
    const newDraft = await this.draftStoryRepo.createAsync(newEntity);

    return newDraft;
  }

  private async updateDraftStoryAsync(data: AutoSaveDraftInput, existing: StoryDraftEntity): Promise<StoryDraftEntity> {
    existing.updateContents(data.contents);
    const updated = await this.draftStoryRepo.updateAsync(existing);

    return updated;
  }
}
