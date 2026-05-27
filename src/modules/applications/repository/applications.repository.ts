import { Injectable } from '@nestjs/common';
import { Application, Prisma } from '@prisma/client';
import { PrismaService } from '@database/prisma.service';
import { User } from '@modules/users/entities/user.entity';
import { ApplicationDto } from '../dto/application.dto';
import { ApplicationResponseDto } from '../dto/applicationResponse.dto';
import { PaginatedServiceResponse, QueryParams } from '@common/interfaces/reusable';

const APPLICATION_SELECT = {
  id: true,
  status: true,
  tags: true,
  createdAt: true,
  updatedAt: true,
  candidate: { select: { id: true, name: true, email: true, cvUrl: true } },
  currentStage: { select: { id: true, name: true, color: true, order: true } },
  recruiter: { select: { id: true, name: true } },
  interviewFeedbacks: {
    select: {
      id: true,
      applicationId: true,
      comment: true,
      score: true,
      createdAt: true,
      updatedAt: true,
      interviewer: { select: { id: true, name: true } },
    },
    orderBy: { createdAt: 'asc' as const },
  },
} satisfies Prisma.ApplicationSelect;

@Injectable()
export class ApplicationsRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: ApplicationDto, user: User): Promise<Application> {
    return this.prisma.application.create({
      data: {
        organizationId: user.organizationId,
        candidateId: data.candidateId,
        currentStageId: data.currentStageId,
        recruiterId: data.recruiterId,
        tags: data.tags,
        status: data.status,
      },
    });
  }

  async findAll(
    where: Prisma.ApplicationWhereInput,
    user: User,
    queryParams?: QueryParams,
  ): Promise<PaginatedServiceResponse<ApplicationResponseDto>> {
    const { orderBy, pagination } = queryParams ?? {};
    const baseWhere: Prisma.ApplicationWhereInput = {
      ...where,
      organizationId: user.organizationId,
    };

    const countTotal = await this.prisma.application.count({ where: baseWhere });
    const data = await this.prisma.application.findMany({
      take: pagination?.limit ? +pagination.limit : undefined,
      skip: pagination?.offset ? +pagination.offset : undefined,
      select: APPLICATION_SELECT,
      orderBy: (orderBy as Prisma.ApplicationOrderByWithRelationInput) ?? { createdAt: 'desc' },
      where: baseWhere,
    });

    return { data: data as unknown as ApplicationResponseDto[], total: countTotal };
  }

  async findOne(
    where: Prisma.ApplicationWhereUniqueInput,
    user: User,
  ): Promise<ApplicationResponseDto | null> {
    return this.prisma.application.findFirst({
      select: APPLICATION_SELECT,
      where: { ...where, organizationId: user.organizationId },
    }) as unknown as Promise<ApplicationResponseDto | null>;
  }

  async update(
    where: Prisma.ApplicationWhereUniqueInput,
    data: Partial<ApplicationDto>,
    user: User,
  ): Promise<Application> {
    return this.prisma.application.update({
      where: { ...where, organizationId: user.organizationId },
      data,
    });
  }

  async moveStage(
    id: number,
    newStageId: number,
    user: User,
  ): Promise<Application> {
    return this.prisma.application.update({
      where: { id, organizationId: user.organizationId },
      data: { currentStageId: newStageId },
    });
  }

  async delete(where: Prisma.ApplicationWhereUniqueInput, user: User): Promise<void> {
    await this.prisma.application.delete({
      where: { ...where, organizationId: user.organizationId },
    });
  }
}
