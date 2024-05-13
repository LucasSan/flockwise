import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  HttpCode,
  NotFoundException,
  Query,
} from '@nestjs/common';
import { ApiNoContentResponse, ApiNotFoundResponse } from '@nestjs/swagger';
import { PaginationQuery } from '@common/decorators/paginationQuery.decorator';
import { Pagination } from '@common/helpers/pagination';
import { ParseSortPipe } from '@common/pipes/sort.pipe';
import { QueryParams } from '@common/interfaces/reusable';
import { Prisma } from '@prisma/client';
import { MessageTemplateOrganizationService } from '../services/message-template-organization.service';
import { MessageTemplateOrganizationDto } from '../dto/message-template-organization.dto';

@Controller('message-template-organization')
export class MessageTemplateOrganizationController {
  constructor(
    private readonly messageTemplateOrganizationService: MessageTemplateOrganizationService,
  ) {}

  @Post()
  async create(@Body() body: MessageTemplateOrganizationDto) {
    const result = await this.messageTemplateOrganizationService.create(body);
    return this.messageTemplateOrganizationService.findOne({ id: result.id });
  }

  @Get()
  async findAll(
    @PaginationQuery({ limit: 10, required: true }) pagination: Pagination,
    @Query('sort', new ParseSortPipe()) sort?: string,
  ) {
    const queryParams: QueryParams = {
      pagination,
      orderBy:
        sort as Prisma.MessageTemplateOrganizationOrderByWithRelationInput,
    };
    return this.messageTemplateOrganizationService.findAll({}, queryParams);
  }

  @Get(':id')
  @ApiNotFoundResponse({
    description: 'Message Template Organization not found!',
  })
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const result = await this.messageTemplateOrganizationService.findOne({
      id,
    });
    if (!result)
      throw new NotFoundException('Message Template Organization not found!');
    return result;
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: MessageTemplateOrganizationDto,
  ) {
    await this.messageTemplateOrganizationService.update({ id }, body);
    return this.messageTemplateOrganizationService.findOne({ id });
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.messageTemplateOrganizationService.delete({ id });
  }
}
