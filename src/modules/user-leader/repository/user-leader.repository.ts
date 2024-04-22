import { Injectable } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { Prisma } from '@prisma/client';
import { UserLeaderDto } from '../dto/user-leader.dto';

@Injectable()
export class UserLeaderRepository {
  constructor(private readonly prisma: PrismaService) {}
  async create(data: UserLeaderDto) {
    return this.prisma.userLeader.create({
      data,
    });
  }

  async findAll(where?: Prisma.UserLeaderWhereInput) {
    const countTotal = await this.prisma.userLeader.count({
      where,
    });
    const data = await this.prisma.userLeader.findMany({
      select: {
        id: true,
        leaderId: true,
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

  async findOne(where: Prisma.UserLeaderWhereInput) {
    return this.prisma.userLeader.findFirst({
      select: {
        id: true,
        leaderId: true,
        userId: true,
        evaluationCycleId: true,
      },
      where,
    });
  }

  async update(where: Prisma.UserLeaderWhereUniqueInput, data: UserLeaderDto) {
    return this.prisma.userLeader.update({
      where,
      data,
    });
  }

  async delete(where: Prisma.UserLeaderWhereUniqueInput) {
    await this.prisma.userLeader.delete({
      where,
    });
  }
}
