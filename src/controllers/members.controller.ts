import { Controller, Get, HttpStatus } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { toMembersPreview, toMemLoginsPreview, MemberPreviewDto, MemLoginPreviewDto } from '../dtos';
import { MemberRepository, MemLoginRepository } from '../repositories';

@Controller('Members')
@ApiTags('Members')
export default class MembersController {
  constructor(private readonly memberRepo: MemberRepository, private readonly memLoginRepo: MemLoginRepository) {}

  @Get('')
  @ApiOperation({ summary: '모든 유저 데이터 불러오기' })
  @ApiResponse({ status: HttpStatus.OK, type: [MemberPreviewDto] })
  async getAllMembersAsync(): Promise<MemberPreviewDto[]> {
    const members = await this.memberRepo.getAllAsync();
    return toMembersPreview(members);
  }

  @Get('history')
  @ApiOperation({ summary: '모든 유저 로그인 히스토리 불러오기' })
  @ApiResponse({ status: HttpStatus.OK, type: [MemLoginPreviewDto] })
  async getAllHistoriesAsync(): Promise<MemLoginPreviewDto[]> {
    const histories = await this.memLoginRepo.getAllAsync();
    return toMemLoginsPreview(histories);
  }
}
