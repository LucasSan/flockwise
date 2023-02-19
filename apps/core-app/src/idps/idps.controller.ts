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

@Controller('idps')
export class IdpsController {
  constructor(private readonly idpsService: IdpsService) {}

  @Post()
  create(@Body() createIdpDto: CreateIdpDto) {
    return this.idpsService.create(createIdpDto);
  }

  @Get()
  findAll() {
    return this.idpsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.idpsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateIdpDto: UpdateIdpDto) {
    return this.idpsService.update(+id, updateIdpDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.idpsService.remove(+id);
  }
}
