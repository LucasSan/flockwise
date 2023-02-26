import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { IdpsService } from './idps.service';
import { CreateIdpDto } from './dto/create-idp.dto';
import { UpdateIdpDto } from './dto/update-idp.dto';
import { Permission } from '../auth/decorators/permission.decorator';

@Controller('idps')
export class IdpsController {
  constructor(private readonly idpsService: IdpsService) {}

  @Post()
  @Permission('idps:create')
  create(@Body() createIdpDto: CreateIdpDto) {
    return this.idpsService.create(createIdpDto);
  }

  @Get()
  @Permission('idps:list')
  findAll() {
    return this.idpsService.findAll();
  }

  @Get(':id')
  @Permission('idps:list')
  findOne(@Param('id') id: string) {
    return this.idpsService.findOne(+id);
  }

  @Patch(':id')
  @Permission('idps:update')
  update(@Param('id') id: string, @Body() updateIdpDto: UpdateIdpDto) {
    return this.idpsService.update(+id, updateIdpDto);
  }

  @Delete(':id')
  @Permission('idps:delete')
  remove(@Param('id') id: string) {
    return this.idpsService.remove(+id);
  }
}
