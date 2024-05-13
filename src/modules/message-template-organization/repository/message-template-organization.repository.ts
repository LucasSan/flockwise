import { Injectable } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { MessageTemplateOrganization, Prisma } from '@prisma/client';
import { QueryParams } from '@common/interfaces/reusable';
import { MessageTemplateOrganizationDto } from '../dto/message-template-organization.dto';

@Injectable()
export class MessageTemplateOrganizationRepository {
  constructor(private readonly prisma: PrismaService) {}
  async create(
    data: MessageTemplateOrganizationDto,
  ): Promise<MessageTemplateOrganization> {
    return this.prisma.messageTemplateOrganization.create({
      data,
    });
  }

  async findAll(
    where: Prisma.MessageTemplateOrganizationWhereInput,
    queryParams?: QueryParams,
  ) {
    const { orderBy, pagination } = queryParams ?? {};

    const countTotal = await this.prisma.messageTemplateOrganization.count({
      where,
    });
    const data = await this.prisma.messageTemplateOrganization.findMany({
      take: pagination?.limit ? +pagination.limit : undefined,
      skip: pagination?.offset ? +pagination.offset : undefined,
      orderBy,
      select: {
        id: true,
        isActive: true,
        organizationId: true,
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
      where,
    });

    return {
      data: data || [],
      total: countTotal,
    };
  }

  async findOne(where: Prisma.MessageTemplateOrganizationWhereInput) {
    return this.prisma.messageTemplateOrganization.findFirst({
      select: {
        id: true,
        isActive: true,
        organizationId: true,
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
      where,
    });
  }

  async update(
    where: Prisma.MessageTemplateOrganizationWhereUniqueInput,
    data: MessageTemplateOrganizationDto,
  ): Promise<MessageTemplateOrganization> {
    return this.prisma.messageTemplateOrganization.update({
      where,
      data,
    });
  }

  async delete(
    where: Prisma.MessageTemplateOrganizationWhereUniqueInput,
  ): Promise<void> {
    await this.prisma.messageTemplateOrganization.delete({
      where,
    });
  }
}
