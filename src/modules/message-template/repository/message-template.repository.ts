import { Injectable } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { MessageTemplate, Prisma } from '@prisma/client';
import { QueryParams } from '@common/interfaces/reusable';
import { MessageTemplateDto } from '../dto/message-template.dto';

@Injectable()
export class MessageTemplateRepository {
  constructor(private readonly prisma: PrismaService) {}
  async create(data: MessageTemplateDto): Promise<MessageTemplate> {
    return this.prisma.messageTemplate.create({
      data,
    });
  }

  async findAll(
    where: Prisma.MessageTemplateWhereInput,
    queryParams?: QueryParams,
  ) {
    const { orderBy, pagination } = queryParams ?? {};

    const countTotal = await this.prisma.messageTemplate.count({
      where,
    });
    const data = await this.prisma.messageTemplate.findMany({
      take: pagination?.limit ? +pagination.limit : undefined,
      skip: pagination?.offset ? +pagination.offset : undefined,
      orderBy,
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
      where,
    });

    return {
      data: data || [],
      total: countTotal,
    };
  }

  async findOne(where: Prisma.MessageTemplateWhereInput) {
    return this.prisma.messageTemplate.findFirst({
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
      where,
    });
  }

  async update(
    where: Prisma.MessageTemplateWhereUniqueInput,
    data: MessageTemplateDto,
  ): Promise<MessageTemplate> {
    return this.prisma.messageTemplate.update({
      where,
      data,
    });
  }

  async delete(where: Prisma.MessageTemplateWhereUniqueInput): Promise<void> {
    await this.prisma.messageTemplate.delete({
      where,
    });
  }
}
