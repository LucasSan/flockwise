import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { OrganizationService } from '../services/organization.service';
import { OrganizationDto } from '../dto/organization.dto';
import { Permission } from '../../../auth/decorators/permission.decorator';

@Controller('organization')
export class OrganizationController {
  constructor(private readonly organizationService: OrganizationService) {}

  @Post()
  @Permission('organization:create')
  async create(@Body() body: OrganizationDto) {
    return this.organizationService.create(body);
  }

  @Get()
  @Permission('organization:list')
  async findAll() {
    return this.organizationService.findAll({});
  }

  @Get(':id')
  @Permission('organization:list')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.organizationService.findOne({ id });
  }

  @Patch(':id')
  @Permission('organization:update')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: OrganizationDto,
  ) {
    return this.organizationService.update({ id }, body);
  }

  @Delete(':id')
  @Permission('organization:delete')
  async delete(@Param('id', ParseIntPipe) id: number) {
    return this.organizationService.delete({ id });
  }
}
