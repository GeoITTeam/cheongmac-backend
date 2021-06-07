import { BadRequestException, Body, Controller, Get, HttpStatus, NotFoundException, Param, Post } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AutoSaveDraftInput, DraftDetailDto, CreateDraftInput } from '../dtos';
import { BoardDraftEntity } from '../entities';
import { toDraftDetail } from '../extensions';
import { BoardDraftRepository } from '../repositories';

@Controller('Drafts')
@ApiTags('Drafts')
export default class DraftsController {
  constructor(private readonly draftRepo: BoardDraftRepository) {}

  @Get('story/member/:seq')
  @ApiOperation({ summary: '청맥이야기 임시저장된 게시글 불러오기 by member seq' })
  @ApiResponse({ status: HttpStatus.OK, type: DraftDetailDto })
  async getStoryDraftByMemberSeqAsync(@Param('seq') seq: number): Promise<DraftDetailDto> {
    const draft = await this.draftRepo.findByMemberAndTypeAsync(seq, 0);
    if (!draft) {
      throw new NotFoundException(
        'DraftsController.getStoryDraftByMemberSeqAsync: 임시저장된 게시글이 존재하지 않습니다.',
      );
    }

    return toDraftDetail(draft);
  }

  @Get('review/member/:seq')
  @ApiOperation({ summary: '치료후기 임시저장된 게시글 불러오기 by member seq' })
  @ApiResponse({ status: HttpStatus.OK, type: DraftDetailDto })
  async getReviewDraftByMemberSeqAsync(@Param('seq') seq: number): Promise<DraftDetailDto> {
    const draft = await this.draftRepo.findByMemberAndTypeAsync(seq, 1);
    if (!draft) {
      throw new NotFoundException(
        'DraftsController.getReviewDraftByMemberSeqAsync: 임시저장된 게시글이 존재하지 않습니다.',
      );
    }

    return toDraftDetail(draft);
  }

  @Post('')
  @ApiOperation({ summary: '게시글 임시저장' })
  @ApiResponse({ status: HttpStatus.OK, type: DraftDetailDto, description: '게시글이 임시저장 되었습니다.' })
  async createDraftAsync(@Body() data: CreateDraftInput): Promise<DraftDetailDto> {
    if (!data) {
      throw new BadRequestException('DraftsController.createDraftAsync: 임시저장 데이터를 찾을 수 없습니다.');
    }

    const existing = await this.draftRepo.findByMemberAndTypeAsync(data.memberSeq, data.type);
    if (existing) {
      const updated = await this.updateDraftAsync(data, existing);
      return toDraftDetail(updated);
    }

    const newDraft = await this.createNewDraftAsync(data);
    return toDraftDetail(newDraft);
  }

  @Post('autoSave')
  @ApiOperation({ summary: '게시글 자동 임시저장' })
  @ApiResponse({ status: HttpStatus.OK, type: DraftDetailDto, description: '게시글이 임시저장 되었습니다.' })
  async autoSaveAsync(@Body() data: AutoSaveDraftInput): Promise<DraftDetailDto> {
    if (!data) {
      throw new BadRequestException('DraftsController.autoSaveAsync: 임시저장 데이터를 찾을 수 없습니다.');
    }

    const existing = await this.draftRepo.findByMemberAndTypeAsync(data.memberSeq, data.type);
    if (existing) {
      const updated = await this.updateDraftAsync(data, existing);
      return toDraftDetail(updated);
    }

    const newDraft = await this.createNewDraftAsync(data);
    return toDraftDetail(newDraft);
  }

  private async createNewDraftAsync(data: CreateDraftInput): Promise<BoardDraftEntity> {
    const newEntity = new BoardDraftEntity(data.memberSeq, data.type, data.contents);
    const newDraft = await this.draftRepo.createAsync(newEntity);

    return newDraft;
  }

  private async updateDraftAsync(data: CreateDraftInput, existing: BoardDraftEntity): Promise<BoardDraftEntity> {
    existing.updateContents(data.contents);
    const updated = await this.draftRepo.updateAsync(existing);

    return updated;
  }
}
