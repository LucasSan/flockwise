import { Injectable } from '@nestjs/common';
import { CreateUserDto } from '../dto/create-user.dto';
import { UpdateUserDto } from '../dto/update-user.dto';
import * as bcrypt from 'bcrypt';
import { Prisma } from '@prisma/client';
import { PrismaService } from '@database/prisma.service';
import { User } from '../entities/user.entity';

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

  async findAll() {
    const users = await this.prisma.user.findMany({
      include: {
        Roles: true,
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
    const model = users.map((user) => {
      return {
        id: user.id,
        profileHeader: {
          fullName: user.name,
          joiningDate: user.startCompanyAt,
          designation: user.Roles.name,
          profileImg: user.image,
          designationIcon: 'mdi:invert-colors',
          coverImg: '/images/pages/profile-banner.png',
        },
        about: [
          {
            property: 'Name',
            value: user.name,
            icon: 'mdi:account-outline',
          },
          {
            property: 'Status',
            value: user.isActive ? 'active' : 'inactive',
            icon: 'mdi:check',
          },
          {
            property: 'Role',
            value: user.Roles.name,
            icon: 'mdi:star-outline',
          },
        ],
        contacts: [
          {
            property: 'Email',
            value: user.email,
            icon: 'mdi:email-outline',
          },
        ],
        teams: [
          ...user.userLeaders.map((userLeader) => {
            return {
              id: userLeader.leader.id,
              fullName: userLeader.leader.name,
              profileImg: userLeader.leader.image,
              type: 'Leader',
            };
          }),
          ...user.userPairs.map((userPair) => {
            return {
              id: userPair.pair.id,
              fullName: userPair.pair.name,
              profileImg: userPair.pair.image,
              type: 'Pair',
            };
          }),
        ],
      };
    });
    return model;
  }

  async findOne(where: Prisma.UserWhereUniqueInput) {
    const user = await this.prisma.user.findUnique({
      where,
      include: {
        Roles: true,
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
    const model = {
      id: user.id,
      profileHeader: {
        fullName: user.name,
        joiningDate: user.startCompanyAt,
        designation: user.Roles.name,
        roleId: user.Roles.id,
        profileImg: user.image,
        designationIcon: 'mdi:invert-colors',
        coverImg: '/images/pages/profile-banner.png',
      },
      about: [
        {
          property: 'Name',
          value: user.name,
          icon: 'mdi:account-outline',
        },
        {
          property: 'Status',
          value: user.isActive ? 'active' : 'inactive',
          icon: 'mdi:check',
        },
        {
          property: 'Role',
          value: user.Roles.name,
          icon: 'mdi:star-outline',
        },
      ],
      contacts: [
        {
          property: 'Email',
          value: user.email,
          icon: 'mdi:email-outline',
        },
      ],
      teams: [
        ...user.userLeaders.map((userLeader) => {
          return {
            id: userLeader.leader.id,
            fullName: userLeader.leader.name,
            profileImg: userLeader.leader.image,
            type: 'leader',
          };
        }),
        ...user.userPairs.map((userPair) => {
          return {
            id: userPair.pair.id,
            fullName: userPair.pair.name,
            profileImg: userPair.pair.image,
            type: 'pair',
          };
        }),
      ],
    };
    return model;
  }

  async findOneByEmail(where: Prisma.UserWhereInput) {
    return this.prisma.user.findFirst({
      where,
      include: {
        Roles: true,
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
                  include: {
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
}
