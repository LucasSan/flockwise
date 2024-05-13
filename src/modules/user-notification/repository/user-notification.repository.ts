import { Injectable } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { UserNotification, Prisma, MessageTemplateEnum } from '@prisma/client';
import { QueryParams } from '@common/interfaces/reusable';
import { UserNotificationDto } from '../dto/user-notification.dto';
import { MessageTemplateRepository } from '@modules/message-template/repository/message-template.repository';
import { MessageTemplateOrganizationRepository } from '@modules/message-template-organization/repository/message-template-organization.repository';

@Injectable()
export class UserNotificationRepository {
  constructor(
    private readonly prisma: PrismaService,
    private readonly messageTemplateRepository: MessageTemplateRepository,
    private readonly messageTemplateOrganizationRepository: MessageTemplateOrganizationRepository,
  ) {}
  async create(data: UserNotificationDto): Promise<UserNotification> {
    const messageTemplate = await this.messageTemplateRepository.findOne({
      name: MessageTemplateEnum[data.template],
    });

    if (!messageTemplate) {
      throw new Error('Message template not found');
    }

    const messageTemplateOrganization =
      await this.messageTemplateOrganizationRepository.findOne({
        messageTemplateId: messageTemplate.id,
      });

    if (!messageTemplateOrganization) {
      throw new Error('Message template organization not found');
    }

    return this.prisma.userNotification.create({
      data: {
        isRead: data.isRead,
        userId: data.userId,
        messageTemplateOrganizationId: messageTemplateOrganization.id,
      },
    });
  }

  async findAll(
    where: Prisma.UserNotificationWhereInput,
    queryParams?: QueryParams,
  ) {
    const { orderBy, pagination } = queryParams ?? {};

    const countTotal = await this.prisma.userNotification.count({
      where,
    });
    const data = await this.prisma.userNotification.findMany({
      take: pagination?.limit ? +pagination.limit : undefined,
      skip: pagination?.offset ? +pagination.offset : undefined,
      orderBy,
      select: {
        id: true,
        isRead: true,
        user: {
          select: {
            id: true,
            name: true,
          },
        },
        createdAt: true,
        messageTemplateOrganization: {
          select: {
            id: true,
            organizationId: true,
            isActive: true,
            messageTemplate: {
              select: {
                id: true,
                name: true,
                message: true,
                subject: true,
                messageType: {
                  select: {
                    id: true,
                    name: true,
                  },
                },
              },
            },
          },
        },
      },
      where,
    });

    return {
      data: data || [],
      total: countTotal,
    };
  }

  async findOne(where: Prisma.UserNotificationWhereUniqueInput) {
    return this.prisma.userNotification.findUnique({
      select: {
        id: true,
        isRead: true,
        user: {
          select: {
            id: true,
            name: true,
          },
        },
        messageTemplateOrganization: {
          select: {
            id: true,
            organizationId: true,
            isActive: true,
            messageTemplate: {
              select: {
                id: true,
                name: true,
                message: true,
                subject: true,
                messageType: {
                  select: {
                    id: true,
                    name: true,
                  },
                },
              },
            },
          },
        },
      },
      where,
    });
  }

  async update(
    where: Prisma.UserNotificationWhereUniqueInput,
    data: UserNotificationDto,
  ): Promise<UserNotification> {
    return this.prisma.userNotification.update({
      where,
      data,
    });
  }

  async delete(where: Prisma.UserNotificationWhereUniqueInput): Promise<void> {
    await this.prisma.userNotification.delete({
      where,
    });
  }
}
