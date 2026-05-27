import { Injectable } from '@nestjs/common';
import { Candidate, Prisma, SocialProfile } from '@prisma/client';
import { PrismaService } from '@database/prisma.service';
import { User } from '@modules/users/entities/user.entity';
import { CandidateDto } from '../dto/candidate.dto';
import { CandidateResponseDto } from '../dto/candidateResponse.dto';
import { SocialProfileDto } from '../dto/social-profile.dto';
import { PaginatedServiceResponse, QueryParams } from '@common/interfaces/reusable';

const CANDIDATE_SELECT = {
  id: true,
  name: true,
  email: true,
  phone: true,
  cvUrl: true,
  notes: true,
  socialAnalysisConsent: true,
  consentGrantedAt: true,
  createdAt: true,
  updatedAt: true,
  socialProfiles: {
    select: { id: true, platform: true, url: true, username: true },
  },
  cultureFitScore: {
    select: { id: true, overall: true, breakdown: true, updatedAt: true },
  },
  referrals: {
    select: {
      id: true,
      jobTitle: true,
      status: true,
      referrer: { select: { id: true, name: true } },
    },
  },
} satisfies Prisma.CandidateSelect;

@Injectable()
export class CandidatesRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CandidateDto, user: User): Promise<Candidate> {
    const createData: Prisma.CandidateCreateInput = {
      name: data.name,
      email: data.email,
      phone: data.phone,
      cvUrl: data.cvUrl,
      notes: data.notes,
      socialAnalysisConsent: data.socialAnalysisConsent ?? false,
      consentGrantedAt: data.socialAnalysisConsent ? new Date() : undefined,
      organization: { connect: { id: user.organizationId } },
    };
    return this.prisma.candidate.create({ data: createData });
  }

  async findAll(
    where: Prisma.CandidateWhereInput,
    user: User,
    queryParams?: QueryParams,
  ): Promise<PaginatedServiceResponse<CandidateResponseDto>> {
    const { orderBy, pagination } = queryParams ?? {};
    const baseWhere: Prisma.CandidateWhereInput = { ...where, organizationId: user.organizationId };

    const countTotal = await this.prisma.candidate.count({ where: baseWhere });
    const data = await this.prisma.candidate.findMany({
      take: pagination?.limit ? +pagination.limit : undefined,
      skip: pagination?.offset ? +pagination.offset : undefined,
      select: CANDIDATE_SELECT,
      orderBy: (orderBy as Prisma.CandidateOrderByWithRelationInput) ?? { createdAt: 'desc' },
      where: baseWhere,
    });

    return { data: data as unknown as CandidateResponseDto[], total: countTotal };
  }

  async findOne(
    where: Prisma.CandidateWhereUniqueInput,
    user: User,
  ): Promise<CandidateResponseDto | null> {
    return this.prisma.candidate.findFirst({
      select: CANDIDATE_SELECT,
      where: { ...where, organizationId: user.organizationId },
    }) as unknown as Promise<CandidateResponseDto | null>;
  }

  async update(
    where: Prisma.CandidateWhereUniqueInput,
    data: Partial<CandidateDto>,
    user: User,
  ): Promise<Candidate> {
    const updateData: Prisma.CandidateUpdateInput = { ...data };
    if (data.socialAnalysisConsent === true) {
      updateData.consentGrantedAt = new Date();
    }
    return this.prisma.candidate.update({
      where: { ...where, organizationId: user.organizationId },
      data: updateData,
    });
  }

  async delete(where: Prisma.CandidateWhereUniqueInput, user: User): Promise<void> {
    await this.prisma.candidate.delete({
      where: { ...where, organizationId: user.organizationId },
    });
  }

  async upsertSocialProfile(
    candidateId: number,
    dto: SocialProfileDto,
  ): Promise<SocialProfile> {
    return this.prisma.socialProfile.upsert({
      where: { candidateId_platform: { candidateId, platform: dto.platform } },
      create: { candidateId, ...dto },
      update: { url: dto.url, username: dto.username },
    });
  }

  async deleteSocialProfile(candidateId: number, platform: string): Promise<void> {
    await this.prisma.socialProfile.deleteMany({
      where: { candidateId, platform },
    });
  }
}
