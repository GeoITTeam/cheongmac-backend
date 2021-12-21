import { Controller, Get, HttpStatus, NotFoundException, Param } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ArtistDetailDto, ArtistPreviewDto, ArtistWithMainDto, ArtistWithWorksDto } from '../dtos';
import { toArtistDetail, toArtistsPreview, toArtistWorksMain, toArtistsWithWorks } from '../extensions';
import { ArtistRepository } from '../repositories';

@Controller({
  path: 'artists',
  version: '2',
})
@ApiTags('Artists')
export default class ArtistsController {
  constructor(private readonly artistRepo: ArtistRepository) {}

  @Get('all')
  @ApiOperation({ summary: '모든 작가 불러오기' })
  @ApiResponse({ status: HttpStatus.OK, type: [ArtistPreviewDto] })
  async getAllArtistsAsync(): Promise<ArtistPreviewDto[]> {
    const [works, count] = await this.artistRepo.findAllAsync();

    return toArtistsPreview(works);
  }

  @Get('id/:id')
  @ApiOperation({ summary: '특정 작가 데이터 불러오기 by id' })
  @ApiResponse({ status: HttpStatus.OK, type: ArtistDetailDto, description: '200. Success. Returns a artist' })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: '404. NotFoundException. Artist was not found',
  })
  async getArtistByIdAsync(@Param('id') id: number): Promise<ArtistDetailDto> {
    const artist = await this.artistRepo.findByIdAsync(id);
    if (!artist) {
      throw new NotFoundException('BoardsController.getArtistByIdAsync: 해당 작가를 찾을 수 없습니다.');
    }

    return toArtistDetail(artist);
  }

  @Get('preview')
  @ApiOperation({ summary: '모든 작가의 preview 데이터 불러오기' })
  @ApiResponse({ status: HttpStatus.OK, type: [ArtistDetailDto], description: '200. Success. Returns a artists' })
  async getArtistsPreviewAsync(): Promise<ArtistPreviewDto[]> {
    const [artists, count] = await this.artistRepo.findAllAsync();

    return toArtistsPreview(artists);
  }

  @Get('preview/withMain')
  @ApiOperation({ summary: '모든 작가의 preview 데이터 불러오기 with main work' })
  @ApiResponse({ status: HttpStatus.OK, type: [ArtistWithMainDto], description: '200. Success. Returns a artists' })
  async getArtistsWithMainAsync(): Promise<ArtistWithMainDto[]> {
    const [artists, count] = await this.artistRepo.findAllAsync(true);

    return toArtistWorksMain(artists);
  }

  @Get('preview/withWorks')
  @ApiOperation({ summary: '모든 작가의 preview 데이터 불러오기 with works' })
  @ApiResponse({ status: HttpStatus.OK, type: [ArtistWithWorksDto], description: '200. Success. Returns a artists' })
  async getArtistsWithWorksAsync(): Promise<ArtistWithWorksDto[]> {
    const [artists, count] = await this.artistRepo.findAllAsync(true);

    return toArtistsWithWorks(artists);
  }
}
