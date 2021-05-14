import { Controller, Get, HttpStatus } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { toMembersPreview, MemberPreviewDto } from '../dtos';
import { MemberRepository } from '../repositories';

@Controller('Members')
@ApiTags('Members')
export default class MembersController {
  constructor(private readonly memberRepo: MemberRepository) {}

  @Get('')
  @ApiOperation({ summary: '모든 유저 데이터 불러오기' })
  @ApiResponse({ status: HttpStatus.OK, type: [MemberPreviewDto] })
  async getAllMembersAsync(): Promise<MemberPreviewDto[]> {
    const members = await this.memberRepo.getAllAsync();
    return toMembersPreview(members);
  }
}
