import { Injectable } from '@nestjs/common';
import { CreateUserDto } from '../dto/create-user.dto';
import { UpdateUserDto } from '../dto/update-user.dto';
import { MessageTemplateEnum, Prisma } from '@prisma/client';
import { UsersRepository } from '../repository/users.repository';
import { User } from '../entities/user.entity';
import { UserResponseDto } from '../dto/userResponse.dto';
import { QueryParams } from '@common/interfaces/reusable';
import { ChangePasswordDto } from '../dto/change-password.dto';
import { MailerService } from '@modules/mailer/services/mailer.service';

@Injectable()
export class UsersService {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly mailerService: MailerService,
  ) {}
  async create(data: CreateUserDto, user: User) {
    const result = await this.usersRepository.create(data, user);
    await this.mailerService.sendMail({
      organizationId: user.organizationId,
      messageType: MessageTemplateEnum.WELCOME,
      recipients: [
        {
          address: data.email,
          name: data.name,
        },
      ],
      placeholderReplacements: {
        name: data.name,
        pwd: result.pwd,
      },
    });
    return result.result;
  }

  async findAll(queryParams?: QueryParams) {
    const result = await this.usersRepository.findAll(queryParams);
    const data = result.data.map((user) => this.formatUser(user));
    return {
      data,
      total: result.total,
    };
  }

  async findOne(
    where: Prisma.UserWhereUniqueInput,
    user?: User,
  ): Promise<UserResponseDto | null> {
    const result = await this.usersRepository.findOne(where, user);
    if (!result) return null;
    return this.formatUser(result);
  }

  async findOneByEmail(where: Prisma.UserWhereInput) {
    return this.usersRepository.findOneByEmail(where);
  }

  async getPermissionsByUserId(where: Prisma.UserWhereUniqueInput) {
    return this.usersRepository.getPermissionsByUserId(where);
  }

  async update(where: Prisma.UserWhereUniqueInput, data: UpdateUserDto) {
    return this.usersRepository.update(where, data);
  }

  async delete(where: Prisma.UserWhereUniqueInput): Promise<void> {
    await this.usersRepository.delete(where);
  }

  async updatePassword(data: ChangePasswordDto, user: User) {
    await this.usersRepository.updatePassword(data, user);
  }

  formatUser(user): UserResponseDto {
    return {
      id: user.id,
      profileHeader: {
        fullName: user.name,
        joiningDate: user.startCompanyAt,
        designation: user.roles.name,
        profileImg: user.image,
        designationIcon: 'mdi:invert-colors',
        coverImg: '/images/pages/profile-banner.png',
        perfilName: user.UserPerfil.name,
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
          id: user.roles.id,
          value: user.roles.name,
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
  }
}
