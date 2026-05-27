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
import { EvaluationCyclesRepository } from '@modules/evaluation-cycles/repository/evaluation-cycle.repository';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly evaluationCyclesRepository: EvaluationCyclesRepository,
    private readonly mailerService: MailerService,
  ) {}
  async create(data: CreateUserDto, user: User) {
    const plainPassword = this.generateRandomPassword();
    const hashedPassword = await bcrypt.hash(plainPassword, 10);

    const result = await this.usersRepository.create(data, user, hashedPassword);

    await this.mailerService.sendMail({
      organizationId: user.organizationId,
      messageType: MessageTemplateEnum.WELCOME,
      recipients: [{ address: data.email, name: data.name }],
      placeholderReplacements: { name: data.name, pwd: plainPassword },
    });

    return result;
  }

  private generateRandomPassword(): string {
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const digits = '0123456789';
    const special = '!@#$%^&*()_+{}[]';
    const all = uppercase + lowercase + digits + special;

    let password =
      uppercase[Math.floor(Math.random() * uppercase.length)] +
      lowercase[Math.floor(Math.random() * lowercase.length)] +
      digits[Math.floor(Math.random() * digits.length)] +
      special[Math.floor(Math.random() * special.length)];

    for (let i = 0; i < 4; i++) {
      password += all[Math.floor(Math.random() * all.length)];
    }

    return password
      .split('')
      .sort(() => Math.random() - 0.5)
      .join('');
  }

  async findAll(user: User, queryParams?: QueryParams) {
    const result = await this.usersRepository.findAll(user, queryParams);
    const data = result.data.map((user) => this.formatUser(user));
    return {
      data,
      total: result.total,
    };
  }

  async getStats(user: User, queryParams?: QueryParams) {
    const result = await this.usersRepository.getStats(queryParams);
    const resultFormatted = result.data.map((user) => this.formatUser(user));
    const data = [];

    for (let i = 0; i < result.data.length; i++) {
      const userData = result.data[i];
      let scoreRangeData = [];
      if (!userData.userScores.length) continue;

      const evaluationCycleData = await this.evaluationCyclesRepository.findOne(
        {
          id: userData.userScores[0]?.evaluationCycle.id,
        },
        user,
      );

      scoreRangeData = evaluationCycleData.scoreRangeEvaluationCycle.filter(
        (item) =>
          Number(item.scoreRange.score) <=
          Number(userData.userScores[0].firstFinalScore),
      );

      data.push({
        ...resultFormatted[i],
        score: {
          score: userData.userScores.length
            ? Number(userData.userScores[0].firstFinalScore)
            : 0,
          scoreName: scoreRangeData.length
            ? scoreRangeData[0].scoreRange.scoreName
            : '',
          evaluationCycleName: userData.userScores.length
            ? userData.userScores[0]?.evaluationCycle.name
            : '',
        },
      });
    }

    return {
      data: data.sort((a, b) => Number(b.score) - Number(a.score)),
      total: data.length,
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
      ...((user.userLeaders || user.userPairs) && {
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
      }),
    };
  }
}
