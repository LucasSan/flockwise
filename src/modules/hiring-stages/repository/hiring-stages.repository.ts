import { Injectable } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { HiringStage, Prisma } from '@prisma/client';
import { User } from '@modules/users/entities/user.entity';
import { HiringStageDto } from '../dto/hiring-stage.dto';
import { HiringStageResponseDto } from '../dto/hiring-stageResponse.dto';
import { PaginatedServiceResponse, QueryParams } from '@common/interfaces/reusable';

@Injectable()
export class HiringStagesRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: HiringStageDto, user: User): Promise<HiringStage> {
    return this.prisma.hiringStage.create({
      data: {
        ...data,
        organizationId: user.organizationId,
      },
    });
  }

  async findAll(
    where: Prisma.HiringStageWhereInput,
    user: User,
    queryParams?: QueryParams,
  ): Promise<PaginatedServiceResponse<HiringStageResponseDto>> {
    const { orderBy, pagination } = queryParams ?? {};

    const countTotal = await this.prisma.hiringStage.count({
      where: { ...where, organizationId: user.organizationId },
    });

    const data = await this.prisma.hiringStage.findMany({
      take: pagination?.limit ? +pagination.limit : undefined,
      skip: pagination?.offset ? +pagination.offset : undefined,
      select: { id: true, name: true, order: true, color: true, isActive: true },
      orderBy: (orderBy as Prisma.HiringStageOrderByWithRelationInput) ?? { order: 'asc' },
      where: { ...where, organizationId: user.organizationId },
    });

    return { data: data || [], total: countTotal };
  }

  async findOne(
    where: Prisma.HiringStageWhereUniqueInput,
    user: User,
  ): Promise<HiringStageResponseDto | null> {
    return this.prisma.hiringStage.findFirst({
      select: { id: true, name: true, order: true, color: true, isActive: true },
      where: { ...where, organizationId: user.organizationId },
    });
  }

  async update(
    where: Prisma.HiringStageWhereUniqueInput,
    data: HiringStageDto,
    user: User,
  ): Promise<HiringStage> {
    return this.prisma.hiringStage.update({
      where: { ...where, organizationId: user.organizationId },
      data,
    });
  }

  async delete(where: Prisma.HiringStageWhereUniqueInput, user: User): Promise<void> {
    await this.prisma.hiringStage.delete({
      where: { ...where, organizationId: user.organizationId },
    });
  }
}
