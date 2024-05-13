import { Injectable } from '@nestjs/common';
import { MessageTemplateOrganization, Prisma } from '@prisma/client';
import { QueryParams } from '@common/interfaces/reusable';
import { MessageTemplateOrganizationDto } from '../dto/message-template-organization.dto';
import { MessageTemplateOrganizationRepository } from '../repository/message-template-organization.repository';

@Injectable()
export class MessageTemplateOrganizationService {
  constructor(
    private readonly messageTemplateOrganizationRepository: MessageTemplateOrganizationRepository,
  ) {}
  async create(
    data: MessageTemplateOrganizationDto,
  ): Promise<MessageTemplateOrganization> {
    return this.messageTemplateOrganizationRepository.create(data);
  }

  async findAll(
    where: Prisma.MessageTemplateOrganizationWhereInput,
    queryParams?: QueryParams,
  ) {
    return this.messageTemplateOrganizationRepository.findAll(
      where,
      queryParams,
    );
  }

  async findOne(where: Prisma.MessageTemplateOrganizationWhereUniqueInput) {
    return this.messageTemplateOrganizationRepository.findOne(where);
  }

  async update(
    where: Prisma.MessageTemplateOrganizationWhereUniqueInput,
    data: MessageTemplateOrganizationDto,
  ): Promise<MessageTemplateOrganization> {
    return this.messageTemplateOrganizationRepository.update(where, data);
  }

  async delete(
    where: Prisma.MessageTemplateOrganizationWhereUniqueInput,
  ): Promise<void> {
    await this.messageTemplateOrganizationRepository.delete(where);
  }
}
