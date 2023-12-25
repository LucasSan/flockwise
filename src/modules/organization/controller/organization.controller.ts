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
import { OrganizationService } from '../services/organization.service';
import { OrganizationDto } from '../dto/organization.dto';
import { Permission } from '../../../auth/decorators/permission.decorator';
import {
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiResponse,
} from '@nestjs/swagger';
import { OrganizationResponseDto } from '../dto/organizationResponse.dto';

@Controller('organization')
export class OrganizationController {
  constructor(private readonly organizationService: OrganizationService) {}

  @Post()
  @ApiResponse({
    status: 200,
    description: 'Create Organization',
    type: OrganizationResponseDto,
  })
  @Permission('organization:create')
  async create(
    @Body() body: OrganizationDto,
  ): Promise<OrganizationResponseDto> {
    const result = await this.organizationService.create(body);
    return this.organizationService.findOne({ id: result.id });
  }

  @Get()
  @ApiResponse({
    status: 200,
    description: 'List Organizations',
    type: [OrganizationResponseDto],
  })
  @Permission('organization:list')
  async findAll(): Promise<Array<OrganizationResponseDto>> {
    return this.organizationService.findAll({});
  }

  @Get(':id')
  @ApiResponse({
    status: 200,
    description: 'Organization by Id',
    type: OrganizationResponseDto,
  })
  @ApiNotFoundResponse({
    description: 'Evaluation not found!',
  })
  @Permission('organization:list')
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<OrganizationResponseDto> {
    const result = await this.organizationService.findOne({ id });
    if (!result) throw new NotFoundException('Organization not found!');
    return result;
  }

  @Patch(':id')
  @ApiResponse({
    status: 200,
    description: 'Update Organization by Id',
    type: OrganizationResponseDto,
  })
  @Permission('organization:update')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: OrganizationDto,
  ): Promise<OrganizationResponseDto> {
    await this.organizationService.update({ id }, body);
    return this.organizationService.findOne({ id });
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission('organization:delete')
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.organizationService.delete({ id });
  }
}
