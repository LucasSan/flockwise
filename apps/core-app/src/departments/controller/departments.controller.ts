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
import { CurrentUser } from '../../auth/decorators/current-user.decorator';
import { Permission } from '../../auth/decorators/permission.decorator';
import { User } from '../../users/entities/user.entity';
import { DepartmentsService } from '../services/departments.service';
import { DepartmentDto } from '../dto/department.dto';

@Controller('departments')
export class DepartmentsController {
  constructor(private readonly departmentsService: DepartmentsService) {}

  @Post()
  @Permission('departments:create')
  create(@Body() body: DepartmentDto, @CurrentUser() user: User) {
    return this.departmentsService.create(body, user);
  }

  @Get()
  @Permission('departments:list')
  findAll(@CurrentUser() user: User) {
    return this.departmentsService.findAll({}, user);
  }

  @Get(':id')
  @Permission('departments:list')
  findOne(@Param('id', ParseIntPipe) id: number, @CurrentUser() user: User) {
    return this.departmentsService.findOne({ id }, user);
  }

  @Patch(':id')
  @Permission('departments:update')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: DepartmentDto,
    @CurrentUser() user: User,
  ) {
    return this.departmentsService.update({ id }, body, user);
  }

  @Delete(':id')
  @Permission('departments:delete')
  delete(@Param('id', ParseIntPipe) id: number, @CurrentUser() user: User) {
    return this.departmentsService.delete({ id }, user);
  }
}
