import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { PerfilGuard } from '../auth/guards/perfil.guard';
import { User } from '../users/entities/user.entity';
import { DepartmentsService } from './departments.service';
import { CreateDepartmentDto } from './dto/create-department.dto';
import { UpdateDepartmentDto } from './dto/update-department.dto';

@Controller('departments')
export class DepartmentsController {
  constructor(private readonly departmentsService: DepartmentsService) {}

  @Post()
  @UseGuards(PerfilGuard)
  create(
    @Body() createDepartmentDto: CreateDepartmentDto,
    @CurrentUser() user: User,
  ) {
    return this.departmentsService.create(createDepartmentDto, user);
  }

  @Get()
  @UseGuards(PerfilGuard)
  findAll(@CurrentUser() user: User) {
    return this.departmentsService.findAll(user);
  }

  @Get(':id')
  @UseGuards(PerfilGuard)
  findOne(@Param('id') id: string, @CurrentUser() user: User) {
    return this.departmentsService.findOne(+id, user);
  }

  @Patch(':id')
  @UseGuards(PerfilGuard)
  update(
    @Param('id') id: string,
    @Body() updateDepartmentDto: UpdateDepartmentDto,
    @CurrentUser() user: User,
  ) {
    return this.departmentsService.update(+id, updateDepartmentDto, user);
  }

  @Delete(':id')
  @UseGuards(PerfilGuard)
  remove(@Param('id') id: string, @CurrentUser() user: User) {
    return this.departmentsService.remove(+id, user);
  }
}
