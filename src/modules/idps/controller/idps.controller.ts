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
} from '@nestjs/common';
import { IdpService } from '../services/idps.service';
import { IdpDto } from '../dto/idp.dto';
import { Permission } from '../../../auth/decorators/permission.decorator';
import { ApiNoContentResponse } from '@nestjs/swagger';

@Controller('idps')
export class IdpsController {
  constructor(private readonly idpService: IdpService) {}

  @Post()
  @Permission('idps:create')
  async create(@Body() body: IdpDto) {
    return this.idpService.create(body);
  }

  @Get()
  @Permission('idps:list')
  async findAll() {
    return this.idpService.findAll({});
  }

  @Get(':id')
  @Permission('idps:list')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.idpService.findOne({ id });
  }

  @Patch(':id')
  @Permission('idps:update')
  async update(@Param('id', ParseIntPipe) id: number, @Body() body: IdpDto) {
    return this.idpService.update({ id }, body);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission('idps:delete')
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.idpService.delete({ id });
  }
}
