import { Injectable } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { ItemCompetenceDto } from '../dto/item-competence.dto';
import { ItemCompetences, Prisma } from '@prisma/client';
import { ItemCompetenceWithCompotencesResponseDto } from '../dto/item-competenceResponse.dto';
import {
  PaginatedServiceResponse,
  QueryParams,
} from '@common/interfaces/reusable';

@Injectable()
export class ItemCompetencesRepository {
  constructor(private readonly prisma: PrismaService) {}
  async create(data: ItemCompetenceDto): Promise<ItemCompetences> {
    const pairsWeight = await this.prisma.evaluationType.findFirst({
      where: {
        name: 'PAIR',
      },
    });
    data.finalWeight =
      (data.autoWeight +
        data.leaderWeight +
        (!!pairsWeight.weight ? data.pairsWeight : 0)) /
        200 +
      (!!pairsWeight.weight ? 100 : 0);
    return this.prisma.itemCompetences.create({
      data,
    });
  }

  async findAll(
    where: Prisma.ItemCompetencesWhereInput,
    queryParams?: QueryParams,
  ): Promise<
    PaginatedServiceResponse<ItemCompetenceWithCompotencesResponseDto>
  > {
    const { orderBy, pagination } = queryParams ?? {};

    const countTotal = await this.prisma.itemCompetences.count({
      where,
    });
    const data = await this.prisma.itemCompetences.findMany({
      take: pagination?.limit ? +pagination.limit : undefined,
      skip: pagination?.offset ? +pagination.offset : undefined,
      orderBy,
      select: {
        id: true,
        name: true,
        autoWeight: true,
        leaderWeight: true,
        pairsWeight: true,
        competence: {
          select: {
            id: true,
            name: true,
          },
        },
      },
      where,
    });

    return {
      data: data || [],
      total: countTotal,
    };
  }

  async findOne(
    where: Prisma.ItemCompetencesWhereUniqueInput,
  ): Promise<ItemCompetenceWithCompotencesResponseDto | null> {
    return this.prisma.itemCompetences.findUnique({
      select: {
        id: true,
        name: true,
        autoWeight: true,
        leaderWeight: true,
        pairsWeight: true,
        competence: {
          select: {
            id: true,
            name: true,
          },
        },
      },
      where,
    });
  }

  async update(
    where: Prisma.ItemCompetencesWhereUniqueInput,
    data: ItemCompetenceDto,
  ): Promise<ItemCompetences> {
    const pairsWeight = await this.prisma.evaluationType.findFirst({
      where: {
        name: 'PAIR',
      },
    });
    data.finalWeight =
      (data.autoWeight +
        data.leaderWeight +
        (!!pairsWeight.weight ? data.pairsWeight : 0)) /
        200 +
      (!!pairsWeight.weight ? 100 : 0);
    return this.prisma.itemCompetences.update({
      where,
      data,
    });
  }

  async delete(where: Prisma.ItemCompetencesWhereUniqueInput): Promise<void> {
    await this.prisma.itemCompetences.delete({
      where,
    });
  }
}
