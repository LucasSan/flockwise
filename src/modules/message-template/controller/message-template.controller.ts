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
import { MessageTemplateService } from '../services/message-template.service';
import { MessageTemplateDto } from '../dto/message-template.dto';

@Controller('message-template')
export class MessageTemplateController {
  constructor(
    private readonly messageTemplateService: MessageTemplateService,
  ) {}

  @Post()
  async create(@Body() body: MessageTemplateDto) {
    const result = await this.messageTemplateService.create(body);
    return this.messageTemplateService.findOne({ id: result.id });
  }

  @Get()
  async findAll(
    @PaginationQuery({ limit: 10, required: true }) pagination: Pagination,
    @Query('sort', new ParseSortPipe()) sort?: string,
  ) {
    const queryParams: QueryParams = {
      pagination,
      orderBy: sort as Prisma.MessageTemplateOrderByWithRelationInput,
    };
    return this.messageTemplateService.findAll({}, queryParams);
  }

  @Get(':id')
  @ApiNotFoundResponse({
    description: 'Message Template not found!',
  })
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const result = await this.messageTemplateService.findOne({ id });
    if (!result) throw new NotFoundException('Message Template not found!');
    return result;
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: MessageTemplateDto,
  ) {
    await this.messageTemplateService.update({ id }, body);
    return this.messageTemplateService.findOne({ id });
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.messageTemplateService.delete({ id });
  }
}
