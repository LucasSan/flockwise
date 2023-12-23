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
} from '@nestjs/common';
import { CurrentUser } from '../../../auth/decorators/current-user.decorator';
import { Permission } from '../../../auth/decorators/permission.decorator';
import { User } from '../../users/entities/user.entity';
import { DepartmentsService } from '../services/departments.service';
import { DepartmentDto } from '../dto/department.dto';
import {
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiResponse,
} from '@nestjs/swagger';
import { DepartmentResponseDto } from '../dto/departmentResponse.dto';

@Controller('departments')
export class DepartmentsController {
  constructor(private readonly departmentsService: DepartmentsService) {}

  @Post()
  @ApiResponse({
    status: 201,
    description: 'Create Department',
    type: DepartmentResponseDto,
  })
  @Permission('departments:create')
  async create(@Body() body: DepartmentDto, @CurrentUser() user: User) {
    const result = await this.departmentsService.create(body, user);
    return this.departmentsService.findOne({ id: result.id }, user);
  }

  @Get()
  @ApiResponse({
    status: 200,
    description: 'List of Departments',
    type: [DepartmentResponseDto],
  })
  @Permission('departments:list')
  async findAll(
    @CurrentUser() user: User,
  ): Promise<Array<DepartmentResponseDto>> {
    return this.departmentsService.findAll({}, user);
  }

  @Get(':id')
  @ApiResponse({
    status: 200,
    description: 'Department by Id',
    type: DepartmentResponseDto,
  })
  @ApiNotFoundResponse({
    description: 'Department not found!',
  })
  @Permission('departments:list')
  async findOne(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: User,
  ): Promise<DepartmentResponseDto> {
    const result = await this.departmentsService.findOne({ id }, user);
    if (!result) throw new NotFoundException('Department not found!');
    return result;
  }

  @Patch(':id')
  @ApiResponse({
    status: 200,
    description: 'Update Department by Id',
    type: DepartmentResponseDto,
  })
  @Permission('departments:update')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: DepartmentDto,
    @CurrentUser() user: User,
  ): Promise<DepartmentResponseDto> {
    await this.departmentsService.update({ id }, body, user);
    return this.departmentsService.findOne({ id }, user);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission('departments:delete')
  async delete(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: User,
  ): Promise<void> {
    await this.departmentsService.delete({ id }, user);
  }
}
