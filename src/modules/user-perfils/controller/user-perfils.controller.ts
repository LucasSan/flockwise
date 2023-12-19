import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { UserPerfilsService } from '../services/user-perfils.service';
import { CreateUserPerfilDto } from '../dto/create-user-perfil.dto';
import { UpdateUserPerfilDto } from '../dto/update-user-perfil.dto';
import { Permission } from '../../../auth/decorators/permission.decorator';

@Controller('user-perfils')
export class UserPerfilsController {
  constructor(private readonly userPerfilsService: UserPerfilsService) {}

  @Post()
  @Permission('user-perfils:create')
  create(@Body() createUserPerfilDto: CreateUserPerfilDto) {
    return this.userPerfilsService.create(createUserPerfilDto);
  }

  @Get()
  @Permission('user-perfils:list')
  findAll() {
    return this.userPerfilsService.findAll();
  }

  @Get(':id')
  @Permission('user-perfils:list')
  findOne(@Param('id') id: string) {
    return this.userPerfilsService.findOne(+id);
  }

  @Patch(':id')
  @Permission('user-perfils:update')
  update(
    @Param('id') id: string,
    @Body() updateUserPerfilDto: UpdateUserPerfilDto,
  ) {
    return this.userPerfilsService.update(+id, updateUserPerfilDto);
  }

  @Delete(':id')
  @Permission('user-perfils:delete')
  remove(@Param('id') id: string) {
    return this.userPerfilsService.remove(+id);
  }
}
