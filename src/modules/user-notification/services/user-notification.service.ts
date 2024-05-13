import { Injectable } from '@nestjs/common';
import { Prisma, UserNotification } from '@prisma/client';
import { QueryParams } from '@common/interfaces/reusable';
import {
  UserNotificationDto,
  UserNotificationMessageTypeEnum,
} from '../dto/user-notification.dto';
import { UserNotificationRepository } from '../repository/user-notification.repository';

@Injectable()
export class UserNotificationService {
  constructor(
    private readonly userNotificationRepository: UserNotificationRepository,
  ) {}
  async create(data: UserNotificationDto): Promise<UserNotification> {
    return this.userNotificationRepository.create(data);
  }

  async findAll(
    where: Prisma.UserNotificationWhereInput,
    queryParams?: QueryParams,
  ) {
    const data = await this.userNotificationRepository.findAll(
      where,
      queryParams,
    );
    const result = data.data.map(this.formatUserNotification);
    return { data: result, total: result.length };
  }

  async findOne(where: Prisma.UserNotificationWhereUniqueInput) {
    const data = await this.userNotificationRepository.findOne(where);
    return this.formatUserNotification(data);
  }

  async update(
    where: Prisma.UserNotificationWhereUniqueInput,
    data: UserNotificationDto,
  ): Promise<UserNotification> {
    return this.userNotificationRepository.update(where, data);
  }

  async delete(where: Prisma.UserNotificationWhereUniqueInput): Promise<void> {
    await this.userNotificationRepository.delete(where);
  }

  private formatUserNotification(userNotification) {
    return {
      id: userNotification.id,
      isRead: userNotification.isRead,
      message:
        userNotification.messageTemplateOrganization.messageTemplate.message,
      title:
        UserNotificationMessageTypeEnum[
          userNotification.messageTemplateOrganization.messageTemplate.name
        ],
      createdAt: userNotification.createdAt,
    };
  }
}
