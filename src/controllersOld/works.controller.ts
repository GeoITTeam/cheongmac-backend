import { Controller, Get, HttpStatus, NotFoundException, Param } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { WorkDetailDto, WorkPreviewDto } from '../dtos';
import { toWorkDetail, toWorksPreview, toWorksPreviewWithArtist } from '../extensions';
import { ArtistRepository, ArtistWorkRepository } from '../repositories';

@Controller({
  path: 'Works',
  version: '1',
})
@ApiTags('Works')
export default class WorksController {
  constructor(private readonly artistRepo: ArtistRepository, private readonly workRepo: ArtistWorkRepository) {}

  @Get('all')
  @ApiOperation({ summary: '모든 작품 불러오기' })
  @ApiResponse({ status: HttpStatus.OK, type: [WorkPreviewDto] })
  async getAllWorksAsync(): Promise<WorkPreviewDto[]> {
    const [works, count] = await this.workRepo.findAllAsync();

    return toWorksPreview(works);
  }

  @Get('id/:id')
  @ApiOperation({ summary: '특정 작품 데이터 불러오기 by id' })
  @ApiResponse({ status: HttpStatus.OK, type: WorkDetailDto, description: '200. Success. Returns a work' })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: '404. NotFoundException. Work was not found',
  })
  async getWorkByIdAsync(@Param('id') id: string): Promise<WorkDetailDto> {
    const work = await this.workRepo.findByIdAsync(+id, true);
    if (!work) {
      throw new NotFoundException('BoardsController.getWorkByIdAsync: 해당 작품을 찾을 수 없습니다.');
    }

    return toWorkDetail(work);
  }

  @Get('preview')
  @ApiOperation({ summary: '각 작가의 메인작품 1개씩의 preview 데이터 불러오기' })
  @ApiResponse({ status: HttpStatus.OK, type: [WorkPreviewDto], description: '200. Success. Returns a works' })
  async getWorksPreviewAsync(): Promise<WorkPreviewDto[]> {
    const [artists, count] = await this.artistRepo.findAllAsync(true);
    const works = artists.filter((a) => a.works.length > 0).map((a) => a.works[0]);

    return toWorksPreviewWithArtist(works, artists);
  }

  @Get('artistId/:artistId')
  @ApiOperation({ summary: '특정 작가의 모든 작품 불러오기' })
  @ApiResponse({ status: HttpStatus.OK, type: [WorkPreviewDto] })
  async getWorksByArtistIdAsync(@Param('artistId') artistId: string): Promise<WorkPreviewDto[]> {
    const [works, count] = await this.workRepo.findByArtistIdAsync(+artistId, 0, 10, true);

    return toWorksPreview(works);
  }

  @Get('others/id/:id')
  @ApiOperation({ summary: '특정 작품 작가의 다른 모든 작품 불러오기' })
  @ApiResponse({ status: HttpStatus.OK, type: [WorkPreviewDto] })
  async getOtherWorksAsync(@Param('id') id: string): Promise<WorkPreviewDto[]> {
    const work = await this.workRepo.findByIdAsync(+id);
    if (!work) {
      throw new NotFoundException('BoardsController.getOtherWorksAsyn: 해당 작품을 찾을 수 없습니다.');
    }
    const [works, count] = await this.workRepo.findByArtistIdAsync(work.artistId, 0, 10, true);

    return toWorksPreview(works.filter((w) => w.id !== +id));
  }
}
