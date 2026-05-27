import { ForbiddenException, Injectable } from '@nestjs/common';
import { CreateUserDto } from '../dto/create-user.dto';
import { UpdateUserDto } from '../dto/update-user.dto';
import * as bcrypt from 'bcrypt';
import { Prisma } from '@prisma/client';
import { PrismaService } from '@database/prisma.service';
import { User } from '../entities/user.entity';
import { QueryParams } from '@common/interfaces/reusable';
import { ChangePasswordDto } from '../dto/change-password.dto';
import { isSuperUser } from '@common/enums/perfil.enum';

@Injectable()
export class UsersRepository {
  constructor(private readonly prisma: PrismaService) {}
  async create(data: CreateUserDto, user: User, hashedPassword: string) {
    const model = await this.prisma.user.create({
      data: {
        ...data,
        organizationId: user.organizationId,
        password: hashedPassword,
        emailVerified: new Date(),
        image: 'https://avatars.githubusercontent.com/u/25294569?v=4',
      },
    });
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password, ...result } = model;
    return result;
  }

  async findAll(user: User, queryParams?: QueryParams) {
    const { orderBy, pagination, evaluationCycleId } = queryParams ?? {};

    const countTotal = await this.prisma.user.count({
      where: {
        organizationId: user.organizationId,
      },
    });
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
          where: {
            evaluationCycleId: evaluationCycleId,
          },
        },
        userPairs: {
          include: {
            pair: true,
          },
          where: {
            evaluationCycleId: evaluationCycleId,
          },
        },
      },
      where: {
        organizationId: user.organizationId,
      },
    });

    return {
      data: data || [],
      total: countTotal,
    };
  }

  async getStats(queryParams?: QueryParams) {
    const { orderBy, pagination } = queryParams ?? {};

    const data = await this.prisma.user.findMany({
      take: pagination?.limit ? +pagination.limit : undefined,
      skip: pagination?.offset ? +pagination.offset : undefined,
      orderBy,
      select: {
        id: true,
        name: true,
        roles: true,
        UserPerfil: {
          select: {
            id: true,
            name: true,
          },
        },
        userScores: {
          select: {
            firstFinalScore: true,
            evaluationCycle: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
      },
      where: {
        isActive: true,
        organizationId: queryParams.organizationId,
      },
    });

    return {
      data: data || [],
      total: data.length,
    };
  }

  async findOne(where: Prisma.UserWhereUniqueInput, user?: User) {
    if (user && where?.id !== user.id) {
      const userPerfil = user.perfilId
        ? await this.prisma.userPerfil.findFirst({
            where: { id: user.perfilId },
          })
        : null;
      if (!isSuperUser(userPerfil?.name)) {
        throw new ForbiddenException('Insufficient permissions to view this user');
      }
    }
    return this.prisma.user.findUnique({
      where,
      select: {
        name: true,
        email: true,
        isActive: true,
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
          where: {
            evaluationCycleId: null,
          },
        },
        userPairs: {
          include: {
            pair: true,
          },
          where: {
            evaluationCycleId: null,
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
    if (
      Object.values(data).length > 0 &&
      Object.values(data).some((v) => v !== undefined)
    ) {
      await this.prisma.user.update({
        where,
        data,
      });
    }
    const currentLeader = await this.prisma.userLeader.findFirst({
      where: {
        userId: where.id,
        evaluationCycleId: null,
      },
    });
    const currentPairs = await this.prisma.userPairs.findMany({
      where: {
        userId: where.id,
        evaluationCycleId: null,
      },
    });
    if (leaderId) {
      if (currentLeader && currentLeader.leaderId !== leaderId) {
        await this.prisma.userLeader.update({
          where: {
            id: currentLeader.id,
          },
          data: {
            evaluationCycleId,
            leaderId,
            userId: where.id,
          },
        });
      } else if (!currentLeader || !currentLeader.leaderId) {
        await this.prisma.userLeader.create({
          data: {
            evaluationCycleId,
            leaderId,
            userId: where.id,
          },
        });
      }
    }

    if (!pairId && currentPairs?.length) {
      await this.prisma.userPairs.deleteMany({
        where: {
          userId: where.id,
          evaluationCycleId: null,
        },
      });
    } else if (pairId && pairId.length) {
      await this.prisma.userPairs.deleteMany({
        where: {
          userId: where.id,
          evaluationCycleId: null,
        },
      });
      // create many userPairs with pairId
      for (const id of pairId) {
        await this.prisma.userPairs.create({
          data: {
            evaluationCycleId,
            pairId: id,
            userId: where.id,
          },
        });
      }
    }
    return this.prisma.user.findUnique({ where });
  }

  async delete(where: Prisma.UserWhereUniqueInput): Promise<void> {
    await this.prisma.user.delete({ where });
  }

  async updatePassword(data: ChangePasswordDto, user: User) {
    const userPerfil = user.perfilId
      ? await this.prisma.userPerfil.findFirst({
          where: { id: user.perfilId },
        })
      : null;
    const userId =
      isSuperUser(userPerfil?.name) && data.userId ? data.userId : user.id;
    const model = await this.prisma.user.update({
      where: {
        id: userId,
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
