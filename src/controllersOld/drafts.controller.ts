import { BadRequestException, Body, Controller, Get, HttpStatus, Param, Post } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AutoSaveDraftInput, DraftDetailDto } from '../dtosOld';
import { BoardDraftEntity } from '../entitiesOld';
import { toDraftDetail } from '../extensionsOld';
import { BoardDraftRepositoryOld } from '../repositoriesOld';

@Controller({
  path: 'Drafts',
  version: '1',
})
@ApiTags('Drafts')
export default class DraftsController {
  constructor(private readonly draftRepo: BoardDraftRepositoryOld) {}

  @Get('story/member/:seq')
  @ApiOperation({ summary: '청맥이야기 자동저장된 게시글 불러오기 by member seq' })
  @ApiResponse({ status: HttpStatus.OK, type: DraftDetailDto })
  async getStoryDraftByMemberSeqAsync(@Param('seq') seq: number): Promise<DraftDetailDto | undefined> {
    const draft = await this.draftRepo.findByMemberAndTypeAsync(seq, 0);
    if (!draft) {
      return undefined;
    }

    return toDraftDetail(draft);
  }

  @Get('review/member/:seq')
  @ApiOperation({ summary: '치료후기 자동저장된 게시글 불러오기 by member seq' })
  @ApiResponse({ status: HttpStatus.OK, type: DraftDetailDto })
  async getReviewDraftByMemberSeqAsync(@Param('seq') seq: number): Promise<DraftDetailDto | undefined> {
    const draft = await this.draftRepo.findByMemberAndTypeAsync(seq, 1);
    if (!draft) {
      return undefined;
    }

    return toDraftDetail(draft);
  }

  @Post('autoSave')
  @ApiOperation({ summary: '게시글 자동저장' })
  @ApiResponse({ status: HttpStatus.OK, type: DraftDetailDto, description: '게시글이 임시저장 되었습니다.' })
  async autoSaveAsync(@Body() data: AutoSaveDraftInput): Promise<DraftDetailDto> {
    if (!data) {
      throw new BadRequestException('DraftsController.autoSaveAsync: 임시저장 데이터를 찾을 수 없습니다.');
    }

    const existing = await this.draftRepo.findByMemberAndTypeAsync(+data.memberSeq, data.type === '1' ? 1 : 0);
    if (existing) {
      const updated = await this.updateDraftAsync(data, existing);
      return toDraftDetail(updated);
    }

    const newDraft = await this.createNewDraftAsync(data);
    return toDraftDetail(newDraft);
  }

  private async createNewDraftAsync(data: AutoSaveDraftInput): Promise<BoardDraftEntity> {
    const newEntity = new BoardDraftEntity(+data.memberSeq, data.type === '1' ? 1 : 0, data.contents);
    const newDraft = await this.draftRepo.createAsync(newEntity);

    return newDraft;
  }

  private async updateDraftAsync(data: AutoSaveDraftInput, existing: BoardDraftEntity): Promise<BoardDraftEntity> {
    existing.updateContents(data.contents);
    const updated = await this.draftRepo.updateAsync(existing);

    return updated;
  }
}
