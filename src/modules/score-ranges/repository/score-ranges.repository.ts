import { Injectable } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { ScoreRangeDto } from '../dto/score-range.dto';
import { Prisma, ScoreRange } from '@prisma/client';
import { User } from '@modules/users/entities/user.entity';

@Injectable()
export class ScoreRangesRepository {
  constructor(private readonly prisma: PrismaService) {}
  async create(data: ScoreRangeDto, user: User): Promise<ScoreRange> {
    return this.prisma.scoreRange.create({
      data: {
        ...data,
        organizationId: user.organizationId,
      },
    });
  }

  async findAll(
    where: Prisma.ScoreRangeWhereInput,
  ): Promise<Array<ScoreRange>> {
    return this.prisma.scoreRange.findMany({ where });
  }

  async findOne(where: Prisma.ScoreRangeWhereUniqueInput): Promise<ScoreRange> {
    return this.prisma.scoreRange.findUnique({
      where,
    });
  }

  async update(
    where: Prisma.ScoreRangeWhereUniqueInput,
    data: ScoreRangeDto,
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
