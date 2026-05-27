import { BadRequestException, Injectable } from '@nestjs/common';
import { Prisma, UserPoints } from '@prisma/client';
import { PrismaService } from '@database/prisma.service';
import { User } from '@modules/users/entities/user.entity';
import { UserPointsResponseDto, MyPointsResponseDto } from '../dto/user-pointsResponse.dto';
import { PaginatedServiceResponse } from '@common/interfaces/reusable';

const POINTS_SELECT = {
  id: true,
  balance: true,
  updatedAt: true,
  user: { select: { id: true, name: true, email: true } },
} satisfies Prisma.UserPointsSelect;

@Injectable()
export class UserPointsRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findMyBalance(user: User): Promise<MyPointsResponseDto> {
    const record = await this.prisma.userPoints.findFirst({
      select: { balance: true },
      where: { userId: user.id, organizationId: user.organizationId },
    });
    return { balance: record?.balance ?? 0 };
  }

  async findAll(user: User): Promise<PaginatedServiceResponse<UserPointsResponseDto>> {
    const where: Prisma.UserPointsWhereInput = { organizationId: user.organizationId };
    const [data, total] = await this.prisma.$transaction([
      this.prisma.userPoints.findMany({
        select: POINTS_SELECT,
        where,
        orderBy: { balance: 'desc' },
      }),
      this.prisma.userPoints.count({ where }),
    ]);
    return { data: data as unknown as UserPointsResponseDto[], total };
  }

  async adjust(targetUserId: number, amount: number, user: User): Promise<UserPoints> {
    return this.prisma.$transaction(async (tx) => {
      const current = await tx.userPoints.findFirst({
        where: { userId: targetUserId, organizationId: user.organizationId },
      });

      const newBalance = (current?.balance ?? 0) + amount;
      if (newBalance < 0) {
        throw new BadRequestException(
          `Cannot reduce balance below 0. Current: ${current?.balance ?? 0}, adjustment: ${amount}.`,
        );
      }

      return tx.userPoints.upsert({
        where: {
          userId_organizationId: {
            userId: targetUserId,
            organizationId: user.organizationId,
          },
        },
        create: {
          userId: targetUserId,
          organizationId: user.organizationId,
          balance: newBalance,
        },
        update: { balance: newBalance },
      });
    });
  }
}
