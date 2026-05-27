import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  HttpCode,
  NotFoundException,
  Query,
} from '@nestjs/common';
import { ApiNoContentResponse, ApiResponse } from '@nestjs/swagger';
import { CurrentUser } from '@auth/decorators/current-user.decorator';
import { Permission } from '@auth/decorators/permission.decorator';
import { Features, Permissions } from '@common/constants/permissions.constants';
import { User } from '@modules/users/entities/user.entity';
import { CandidatesService } from '../services/candidates.service';
import { CandidateDto } from '../dto/candidate.dto';
import { CandidateResponseDto } from '../dto/candidateResponse.dto';
import { SocialProfileDto } from '../dto/social-profile.dto';
import { Pagination, PaginationResponse } from '@common/helpers/pagination';
import { PaginationQuery } from '@common/decorators/paginationQuery.decorator';
import { QueryParams } from '@common/interfaces/reusable';
import { ParseSortPipe } from '@common/pipes/sort.pipe';
import { Prisma } from '@prisma/client';

@Controller('candidates')
export class CandidatesController {
  constructor(private readonly candidatesService: CandidatesService) {}

  @Post()
  @ApiResponse({ status: 201, type: CandidateResponseDto })
  @Permission({ feature: Features.Candidates, permissions: [Permissions.Candidates.CREATE] })
  async create(
    @Body() body: CandidateDto,
    @CurrentUser() user: User,
  ): Promise<CandidateResponseDto> {
    const result = await this.candidatesService.create(body, user);
    return this.candidatesService.findOne({ id: result.id }, user);
  }

  @Get()
  @ApiResponse({ status: 200, type: [CandidateResponseDto] })
  @Permission({ feature: Features.Candidates, permissions: [Permissions.Candidates.LIST] })
  async findAll(
    @PaginationQuery({ limit: 20, required: true }) pagination: Pagination,
    @CurrentUser() user: User,
    @Query('q') q?: string,
    @Query('sort', new ParseSortPipe()) sort?: string,
  ): Promise<PaginationResponse<CandidateResponseDto>> {
    const where: Prisma.CandidateWhereInput = q
      ? { OR: [{ name: { contains: q } }, { email: { contains: q } }] }
      : {};
    const queryParams: QueryParams = {
      pagination,
      orderBy: sort as Prisma.CandidateOrderByWithRelationInput,
    };
    return this.candidatesService.findAll(where, user, queryParams);
  }

  @Get(':id')
  @ApiResponse({ status: 200, type: CandidateResponseDto })
  @Permission({ feature: Features.Candidates, permissions: [Permissions.Candidates.LIST] })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: User,
  ): Promise<CandidateResponseDto> {
    const result = await this.candidatesService.findOne({ id }, user);
    if (!result) throw new NotFoundException('Candidate not found');
    return result;
  }

  @Patch(':id')
  @ApiResponse({ status: 200, type: CandidateResponseDto })
  @Permission({ feature: Features.Candidates, permissions: [Permissions.Candidates.UPDATE] })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: CandidateDto,
    @CurrentUser() user: User,
  ): Promise<CandidateResponseDto> {
    await this.candidatesService.update({ id }, body, user);
    return this.candidatesService.findOne({ id }, user);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission({ feature: Features.Candidates, permissions: [Permissions.Candidates.DELETE] })
  async delete(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: User,
  ): Promise<void> {
    await this.candidatesService.delete({ id }, user);
  }

  // ── Social profiles ──────────────────────────────────────────────────────────

  @Post(':id/social-profiles')
  @ApiResponse({ status: 201, description: 'Upsert a social profile for the candidate' })
  @Permission({ feature: Features.Candidates, permissions: [Permissions.Candidates.UPDATE] })
  async upsertSocialProfile(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: SocialProfileDto,
    @CurrentUser() user: User,
  ) {
    return this.candidatesService.upsertSocialProfile(id, body, user);
  }

  @Delete(':id/social-profiles/:platform')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission({ feature: Features.Candidates, permissions: [Permissions.Candidates.UPDATE] })
  async deleteSocialProfile(
    @Param('id', ParseIntPipe) id: number,
    @Param('platform') platform: string,
    @CurrentUser() user: User,
  ): Promise<void> {
    await this.candidatesService.deleteSocialProfile(id, platform, user);
  }
}
