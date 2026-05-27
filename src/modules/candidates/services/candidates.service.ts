import { Injectable, NotFoundException } from '@nestjs/common';
import { Candidate, Prisma, SocialProfile } from '@prisma/client';
import { User } from '@modules/users/entities/user.entity';
import { CandidateDto } from '../dto/candidate.dto';
import { CandidateResponseDto } from '../dto/candidateResponse.dto';
import { SocialProfileDto } from '../dto/social-profile.dto';
import { CandidatesRepository } from '../repository/candidates.repository';
import { PaginatedServiceResponse, QueryParams } from '@common/interfaces/reusable';

@Injectable()
export class CandidatesService {
  constructor(private readonly candidatesRepository: CandidatesRepository) {}

  async create(dto: CandidateDto, user: User): Promise<Candidate> {
    return this.candidatesRepository.create(dto, user);
  }

  async findAll(
    where: Prisma.CandidateWhereInput,
    user: User,
    queryParams?: QueryParams,
  ): Promise<PaginatedServiceResponse<CandidateResponseDto>> {
    return this.candidatesRepository.findAll(where, user, queryParams);
  }

  async findOne(
    where: Prisma.CandidateWhereUniqueInput,
    user: User,
  ): Promise<CandidateResponseDto | null> {
    return this.candidatesRepository.findOne(where, user);
  }

  async update(
    where: Prisma.CandidateWhereUniqueInput,
    dto: Partial<CandidateDto>,
    user: User,
  ): Promise<Candidate> {
    return this.candidatesRepository.update(where, dto, user);
  }

  async delete(where: Prisma.CandidateWhereUniqueInput, user: User): Promise<void> {
    await this.candidatesRepository.delete(where, user);
  }

  async upsertSocialProfile(
    candidateId: number,
    dto: SocialProfileDto,
    user: User,
  ): Promise<SocialProfile> {
    const candidate = await this.findOne({ id: candidateId }, user);
    if (!candidate) throw new NotFoundException('Candidate not found');
    return this.candidatesRepository.upsertSocialProfile(candidateId, dto);
  }

  async deleteSocialProfile(
    candidateId: number,
    platform: string,
    user: User,
  ): Promise<void> {
    const candidate = await this.findOne({ id: candidateId }, user);
    if (!candidate) throw new NotFoundException('Candidate not found');
    await this.candidatesRepository.deleteSocialProfile(candidateId, platform);
  }
}
