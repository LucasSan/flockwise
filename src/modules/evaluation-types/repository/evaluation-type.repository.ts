import { Injectable } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { User } from '../../users/entities/user.entity';
import { EvaluationTypeDto } from '../dto/evaluation-type.dto';
import { EvaluationType, Prisma } from '@prisma/client';
import { EvaluationTypeResponseDto } from '../dto/evaluation-typeResponse.dto';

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

  async findAll(user: User): Promise<Array<EvaluationTypeResponseDto>> {
    return this.prisma.evaluationType.findMany({
      select: {
        id: true,
        name: true,
        weight: true,
      },
      where: {
        ...(user.perfilId !== 3 && { organizationId: user.organizationId }),
      },
    });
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
