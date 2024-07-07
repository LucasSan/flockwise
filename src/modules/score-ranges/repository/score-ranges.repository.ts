import { Injectable } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { Prisma, ScoreRange } from '@prisma/client';
import { User } from '@modules/users/entities/user.entity';
import { ScoreRangeResponseDto } from '../dto/score-rangeResponse.dto';
import {
  PaginatedServiceResponse,
  QueryParams,
} from '@common/interfaces/reusable';

@Injectable()
export class ScoreRangesRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data, user: User): Promise<ScoreRange> {
    return this.prisma.scoreRange.create({
      data: {
        ...data,
        organizationId: user.organizationId,
      },
    });
  }

  async findAll(
    where: Prisma.ScoreRangeWhereInput,
    user: User,
    queryParams?: QueryParams,
  ): Promise<PaginatedServiceResponse<ScoreRangeResponseDto>> {
    const { orderBy, pagination } = queryParams ?? {};

    const countTotal = await this.prisma.scoreRange.count({
      where: {
        ...where,
        organizationId: user.organizationId,
      },
    });
    const data = await this.prisma.scoreRange.findMany({
      take: pagination?.limit ? +pagination.limit : undefined,
      skip: pagination?.offset ? +pagination.offset : undefined,
      orderBy,
      select: {
        id: true,
        name: true,
        scoreName: true,
        score: true,
      },
      where: {
        ...where,
        organizationId: user.organizationId,
      },
    });

    return {
      data: data || [],
      total: countTotal,
    };
  }

  async findOne(
    where: Prisma.ScoreRangeWhereUniqueInput,
  ): Promise<ScoreRangeResponseDto | null> {
    return this.prisma.scoreRange.findUnique({
      select: {
        id: true,
        name: true,
        scoreName: true,
        score: true,
      },
      where,
    });
  }

  async update(
    where: Prisma.ScoreRangeWhereUniqueInput,
    data,
  ): Promise<ScoreRange> {
    return this.prisma.scoreRange.update({
      where,
      data,
    });
  }

  async delete(where: Prisma.ScoreRangeWhereUniqueInput): Promise<void> {
    await this.prisma.scoreRange.delete({
      where,
    });
  }
}
