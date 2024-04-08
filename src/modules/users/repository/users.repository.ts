import { Injectable } from '@nestjs/common';
import { CreateUserDto } from '../dto/create-user.dto';
import { UpdateUserDto } from '../dto/update-user.dto';
import * as bcrypt from 'bcrypt';
import { Prisma } from '@prisma/client';
import { PrismaService } from '@database/prisma.service';
import { User } from '../entities/user.entity';
import { QueryParams } from '@common/interfaces/reusable';
import { ChangePasswordDto } from '../dto/change-password.dto';

@Injectable()
export class UsersRepository {
  constructor(private readonly prisma: PrismaService) {}
  async create(data: CreateUserDto, user: User) {
    const model = await this.prisma.user.create({
      data: {
        ...data,
        organizationId: user.organizationId,
        password: await bcrypt.hash(data.password, 10),
      },
    });
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password, ...result } = model;
    return result;
  }

  async findAll(queryParams?: QueryParams) {
    const { orderBy, pagination } = queryParams ?? {};

    const countTotal = await this.prisma.user.count();
    const data = await this.prisma.user.findMany({
      take: pagination?.limit ? +pagination.limit : undefined,
      skip: pagination?.offset ? +pagination.offset : undefined,
      orderBy,
      include: {
        roles: true,
        UserPerfil: {
          select: {
            id: true,
            name: true,
          },
        },
        userLeaders: {
          include: {
            leader: true,
          },
        },
        userPairs: {
          include: {
            pair: true,
          },
        },
      },
    });

    return {
      data: data || [],
      total: countTotal,
    };
  }

  async findOne(where: Prisma.UserWhereUniqueInput) {
    return this.prisma.user.findUnique({
      where,
      select: {
        name: true,
        email: true,
        roles: true,
        roleId: true,
        UserPerfil: {
          select: {
            id: true,
            name: true,
          },
        },
        userLeaders: {
          include: {
            leader: true,
          },
        },
        userPairs: {
          include: {
            pair: true,
          },
        },
      },
    });
  }

  async findOneByEmail(where: Prisma.UserWhereInput) {
    return this.prisma.user.findFirst({
      where,
      include: {
        roles: true,
      },
    });
  }

  async getPermissionsByUserId(where: Prisma.UserWhereUniqueInput) {
    return this.prisma.user.findFirst({
      where,
      include: {
        UserPerfil: {
          include: {
            perfilPermissions: {
              include: {
                permissionFeature: {
                  select: {
                    feature: {
                      select: {
                        id: true,
                        name: true,
                      },
                    },
                    permission: true,
                  },
                },
              },
            },
          },
        },
      },
    });
  }

  async update(where: Prisma.UserWhereUniqueInput, body: UpdateUserDto) {
    const { leaderId, pairId, evaluationCycleId, ...data } = body;
    if (data) {
      await this.prisma.user.update({
        where,
        data,
      });
    }
    if (leaderId) {
      await this.prisma.userLeader.create({
        data: {
          evaluationCycleId,
          leaderId,
          userId: where.id,
        },
      });
    }
    if (pairId) {
      await this.prisma.userPairs.create({
        data: {
          evaluationCycleId,
          pairId,
          userId: where.id,
        },
      });
    }
    return this.prisma.user.findUnique({ where });
  }

  async delete(where: Prisma.UserWhereUniqueInput): Promise<void> {
    await this.prisma.user.delete({ where });
  }

  async updatePassword(data: ChangePasswordDto, user: User) {
    const model = await this.prisma.user.update({
      where: {
        id: user.id,
      },
      data: {
        password: await bcrypt.hash(data.password, 10),
        isFirstLogin: false,
      },
    });
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password, ...result } = model;
    return result;
  }
}
