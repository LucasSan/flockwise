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
    const pwd = this.generateRandomPassword();
    const model = await this.prisma.user.create({
      data: {
        ...data,
        organizationId: user.organizationId,
        password: await bcrypt.hash(pwd, 10),
        emailVerified: new Date(),
        image: 'https://avatars.githubusercontent.com/u/25294569?v=4',
      },
    });
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password, ...result } = model;
    return { result: result, pwd };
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
      const userPerfil = await this.prisma.userPerfil.findFirst({
        where: {
          id: user.perfilId,
        },
      });
      if (
        userPerfil.name.toLowerCase() !== 'god' &&
        userPerfil.name.toLowerCase() !== 'admin'
      ) {
        throw new Error('Unauthorized');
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
    const userPerfil = await this.prisma.userPerfil.findFirst({
      where: {
        id: user.perfilId,
      },
    });
    const userId =
      userPerfil.name.toLowerCase() === 'admin' ||
      userPerfil.name.toLowerCase() === 'god'
        ? data.userId
        : user.id;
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

  generateRandomPassword() {
    const uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowercaseChars = 'abcdefghijklmnopqrstuvwxyz';
    const numericChars = '0123456789';
    const specialChars = '!@#$%^&*()_+{}[]';

    const allChars =
      uppercaseChars + lowercaseChars + numericChars + specialChars;

    let password = '';
    password +=
      uppercaseChars[Math.floor(Math.random() * uppercaseChars.length)];
    password +=
      lowercaseChars[Math.floor(Math.random() * lowercaseChars.length)];
    password += numericChars[Math.floor(Math.random() * numericChars.length)];
    password += specialChars[Math.floor(Math.random() * specialChars.length)];

    for (let i = 0; i < 4; i++) {
      const randomIndex = Math.floor(Math.random() * allChars.length);
      password += allChars[randomIndex];
    }

    password = this.shuffleString(password);
    return password;
  }

  shuffleString(str: string) {
    const array = str.split('');
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array.join('');
  }
}
