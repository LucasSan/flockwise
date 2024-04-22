import { Injectable } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { Prisma } from '@prisma/client';
import { UserPairDto } from '../dto/user-pair.dto';

@Injectable()
export class UserPairRepository {
  constructor(private readonly prisma: PrismaService) {}
  async create(data: UserPairDto) {
    return this.prisma.userPairs.create({
      data,
    });
  }

  async findAll(where?: Prisma.UserPairsWhereInput) {
    const countTotal = await this.prisma.userPairs.count({
      where,
    });
    const data = await this.prisma.userPairs.findMany({
      select: {
        id: true,
        pairId: true,
        userId: true,
        evaluationCycleId: true,
      },
      where,
    });

    return {
      data: data || [],
      total: countTotal,
    };
  }

  async findOne(where: Prisma.UserPairsWhereInput) {
    return this.prisma.userPairs.findFirst({
      select: {
        id: true,
        pairId: true,
        userId: true,
        evaluationCycleId: true,
      },
      where,
    });
  }

  async update(where: Prisma.UserPairsWhereUniqueInput, data: UserPairDto) {
    return this.prisma.userPairs.update({
      where,
      data,
    });
  }

  async delete(where: Prisma.UserPairsWhereUniqueInput) {
    await this.prisma.userPairs.delete({
      where,
    });
  }
}
