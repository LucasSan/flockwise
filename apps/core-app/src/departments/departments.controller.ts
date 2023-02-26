import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Permission } from '../auth/decorators/permission.decorator';
import { User } from '../users/entities/user.entity';
import { DepartmentsService } from './departments.service';
import { CreateDepartmentDto } from './dto/create-department.dto';
import { UpdateDepartmentDto } from './dto/update-department.dto';

@Controller('departments')
export class DepartmentsController {
  constructor(private readonly departmentsService: DepartmentsService) {}

  @Post()
  @Permission('departments:create')
  create(
    @Body() createDepartmentDto: CreateDepartmentDto,
    @CurrentUser() user: User,
  ) {
    return this.departmentsService.create(createDepartmentDto, user);
  }

  @Get()
  @Permission('departments:list')
  findAll(@CurrentUser() user: User) {
    return this.departmentsService.findAll(user);
  }

  @Get(':id')
  @Permission('departments:list')
  findOne(@Param('id') id: string, @CurrentUser() user: User) {
    return this.departmentsService.findOne(+id, user);
  }

  @Patch(':id')
  @Permission('departments:update')
  update(
    @Param('id') id: string,
    @Body() updateDepartmentDto: UpdateDepartmentDto,
    @CurrentUser() user: User,
  ) {
    return this.departmentsService.update(+id, updateDepartmentDto, user);
  }

  @Delete(':id')
  @Permission('departments:delete')
  remove(@Param('id') id: string, @CurrentUser() user: User) {
    return this.departmentsService.remove(+id, user);
  }
}
