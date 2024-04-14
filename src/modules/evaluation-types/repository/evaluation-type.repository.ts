import { Injectable } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { User } from '../../users/entities/user.entity';
import { EvaluationTypeDto } from '../dto/evaluation-type.dto';
import { EvaluationType, Prisma } from '@prisma/client';
import { EvaluationTypeResponseDto } from '../dto/evaluation-typeResponse.dto';
import {
  PaginatedServiceResponse,
  QueryParams,
} from '@common/interfaces/reusable';

@Injectable()
export class EvaluationTypesRepository {
  constructor(private readonly prisma: PrismaService) {}
  async create(data: EvaluationTypeDto, user: User): Promise<EvaluationType> {
    return this.prisma.evaluationType.create({
      data: {
        ...data,
        ...(user.perfilId !== 3 && { organizationId: user.organizationId }),
      },
    });
  }

  async findAll(
    user: User,
    queryParams?: QueryParams,
  ): Promise<PaginatedServiceResponse<EvaluationTypeResponseDto>> {
    const { orderBy, pagination } = queryParams ?? {};

    const countTotal = await this.prisma.evaluationType.count({
      where: {
        ...(user.perfilId !== 3 && { organizationId: user.organizationId }),
      },
    });
    const data = await this.prisma.evaluationType.findMany({
      take: pagination?.limit ? +pagination.limit : undefined,
      skip: pagination?.offset ? +pagination.offset : undefined,
      orderBy,
      select: {
        id: true,
        name: true,
        weight: true,
      },
      where: {
        ...(user.perfilId !== 3 && { organizationId: user.organizationId }),
        name: {
          not: 'FEEDBACK',
        },
      },
    });

    return {
      data: data || [],
      total: countTotal,
    };
  }

  async findOne(
    where: Prisma.EvaluationTypeWhereUniqueInput,
    user: User,
  ): Promise<EvaluationTypeResponseDto> {
    return this.prisma.evaluationType.findUnique({
      select: {
        id: true,
        name: true,
        weight: true,
      },
      where: {
        ...where,
        ...(user.perfilId !== 3 && { organizationId: user.organizationId }),
      },
    });
  }

  async update(
    where: Prisma.EvaluationTypeWhereUniqueInput,
    data: EvaluationTypeDto,
    user: User,
  ): Promise<EvaluationType> {
    return this.prisma.evaluationType.update({
      where: {
        ...where,
        ...(user.perfilId !== 3 && { organizationId: user.organizationId }),
      },
      data,
    });
  }

  async delete(
    where: Prisma.EvaluationTypeWhereUniqueInput,
    user: User,
  ): Promise<void> {
    await this.prisma.evaluationType.delete({
      where: {
        ...where,
        ...(user.perfilId !== 3 && { organizationId: user.organizationId }),
      },
    });
  }
}
