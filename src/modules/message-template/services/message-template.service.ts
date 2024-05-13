import { Injectable } from '@nestjs/common';
import { MessageTemplate, Prisma } from '@prisma/client';
import { QueryParams } from '@common/interfaces/reusable';
import { MessageTemplateDto } from '../dto/message-template.dto';
import { MessageTemplateRepository } from '../repository/message-template.repository';

@Injectable()
export class MessageTemplateService {
  constructor(
    private readonly messageTemplateRepository: MessageTemplateRepository,
  ) {}
  async create(data: MessageTemplateDto): Promise<MessageTemplate> {
    return this.messageTemplateRepository.create(data);
  }

  async findAll(
    where: Prisma.MessageTemplateWhereInput,
    queryParams?: QueryParams,
  ) {
    return this.messageTemplateRepository.findAll(where, queryParams);
  }

  async findOne(where: Prisma.MessageTemplateWhereUniqueInput) {
    return this.messageTemplateRepository.findOne(where);
  }

  async update(
    where: Prisma.MessageTemplateWhereUniqueInput,
    data: MessageTemplateDto,
  ): Promise<MessageTemplate> {
    return this.messageTemplateRepository.update(where, data);
  }

  async delete(where: Prisma.MessageTemplateWhereUniqueInput): Promise<void> {
    await this.messageTemplateRepository.delete(where);
  }
}
