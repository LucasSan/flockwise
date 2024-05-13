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
import { MessageTypeEnum, Prisma } from '@prisma/client';
import { UserNotificationDto } from '../dto/user-notification.dto';
import { UserNotificationService } from '../services/user-notification.service';

@Controller('user-notification')
export class UserNotificationController {
  constructor(
    private readonly userNotificationService: UserNotificationService,
  ) {}

  @Post()
  async create(@Body() body: UserNotificationDto) {
    const result = await this.userNotificationService.create(body);
    return this.userNotificationService.findOne({ id: result.id });
  }

  @Get()
  async findAll(
    @PaginationQuery({ limit: 10, required: true }) pagination: Pagination,
    @Query('userId', ParseIntPipe) userId?: number,
    @Query('sort', new ParseSortPipe()) sort?: string,
  ) {
    const queryParams: QueryParams = {
      pagination,
      orderBy: sort as Prisma.UserNotificationOrderByWithRelationInput,
    };
    return this.userNotificationService.findAll(
      {
        userId,
        isRead: false,
        messageTemplateOrganization: {
          isActive: true,
          messageTemplate: { messageType: { name: MessageTypeEnum.PUSH } },
        },
      },
      queryParams,
    );
  }

  @Get(':id')
  @ApiNotFoundResponse({
    description: 'User Notification not found!',
  })
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const result = await this.userNotificationService.findOne({ id });
    if (!result) throw new NotFoundException('User Notification not found!');
    return result;
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UserNotificationDto,
  ) {
    await this.userNotificationService.update({ id }, body);
    return this.userNotificationService.findOne({ id });
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.userNotificationService.delete({ id });
  }
}
