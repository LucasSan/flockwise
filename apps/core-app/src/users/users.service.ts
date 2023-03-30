import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from '../prisma.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}
  async create(createUserDto: CreateUserDto) {
    const user = await this.prisma.user.create({
      data: {
        ...createUserDto,
        password: await bcrypt.hash(createUserDto.password, 10),
      },
    });
    const { password, ...result } = user;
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

  async findOne(id: number) {
    const user = await this.prisma.user.findFirst({
      where: { id },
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

  async findOneByEmail(email: string) {
    const user = await this.prisma.user.findFirst({
      where: { email },
      include: {
        Roles: true,
      },
    });
    return user;
  }

  async getPermissionsByUserId(id: number) {
    const user = await this.prisma.user.findFirst({
      where: { id },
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
    return user;
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    const { leaderId, pairId, evaluationCycleId, ...data } = updateUserDto;
    if (data) {
      await this.prisma.user.update({
        where: { id },
        data: data,
      });
    }
    if (leaderId) {
      await this.prisma.userLeader.create({
        data: {
          evaluationCycleId,
          leaderId,
          userId: id,
        },
      });
    }
    if (pairId) {
      await this.prisma.userPairs.create({
        data: {
          evaluationCycleId,
          pairId,
          userId: id,
        },
      });
    }
    const user = await this.prisma.user.findFirst({ where: { id } });
    return user;
  }

  async remove(id: number) {
    const user = await this.prisma.user.delete({ where: { id } });
    return user;
  }
}
