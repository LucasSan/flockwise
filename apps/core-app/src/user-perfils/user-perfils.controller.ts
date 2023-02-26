import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { UserPerfilsService } from './user-perfils.service';
import { CreateUserPerfilDto } from './dto/create-user-perfil.dto';
import { UpdateUserPerfilDto } from './dto/update-user-perfil.dto';

@Controller('user-perfils')
export class UserPerfilsController {
  constructor(private readonly userPerfilsService: UserPerfilsService) {}

  @Post()
  create(@Body() createUserPerfilDto: CreateUserPerfilDto) {
    return this.userPerfilsService.create(createUserPerfilDto);
  }

  @Get()
  findAll() {
    return this.userPerfilsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.userPerfilsService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateUserPerfilDto: UpdateUserPerfilDto,
  ) {
    return this.userPerfilsService.update(+id, updateUserPerfilDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.userPerfilsService.remove(+id);
  }
}
