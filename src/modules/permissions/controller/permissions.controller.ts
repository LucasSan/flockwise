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
import { PermissionsService } from '../services/permissions.service';
import { PermissionDto } from '../dto/permission.dto';
import { Permission } from '../../../auth/decorators/permission.decorator';
import {
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiResponse,
} from '@nestjs/swagger';
import { PermissionResponseDto } from '../dto/permissionResponse.dto';

@Controller('permissions')
export class PermissionsController {
  constructor(private readonly permissionsService: PermissionsService) {}

  @Post()
  @ApiResponse({
    status: 201,
    description: 'Create Permission',
    type: PermissionResponseDto,
  })
  @Permission('permissions:create')
  async create(@Body() body: PermissionDto): Promise<PermissionResponseDto> {
    const result = await this.permissionsService.create(body);
    return this.permissionsService.findOne({ id: result.id });
  }

  @Get()
  @ApiResponse({
    status: 200,
    description: 'List Permissions',
    type: [PermissionResponseDto],
  })
  @Permission('permissions:list')
  async findAll(): Promise<Array<PermissionResponseDto>> {
    return this.permissionsService.findAll({});
  }

  @Get(':id')
  @ApiResponse({
    status: 200,
    description: 'Permission by Id',
    type: PermissionResponseDto,
  })
  @ApiNotFoundResponse({
    description: 'Permission not found!',
  })
  @Permission('permissions:list')
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<PermissionResponseDto> {
    const result = await this.permissionsService.findOne({ id });
    if (!result) throw new NotFoundException('Permission not found!');
    return result;
  }

  @Patch(':id')
  @ApiResponse({
    status: 200,
    description: 'Update Permission by Id',
    type: PermissionResponseDto,
  })
  @Permission('permissions:update')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: PermissionDto,
  ): Promise<PermissionResponseDto> {
    await this.permissionsService.update({ id }, body);
    return this.permissionsService.findOne({ id });
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission('permissions:delete')
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.permissionsService.delete({ id });
  }
}
