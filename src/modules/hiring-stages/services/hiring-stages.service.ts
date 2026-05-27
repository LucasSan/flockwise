import { Injectable } from '@nestjs/common';
import { HiringStage, Prisma } from '@prisma/client';
import { User } from '@modules/users/entities/user.entity';
import { HiringStageDto } from '../dto/hiring-stage.dto';
import { HiringStageResponseDto } from '../dto/hiring-stageResponse.dto';
import { HiringStagesRepository } from '../repository/hiring-stages.repository';
import { PaginatedServiceResponse, QueryParams } from '@common/interfaces/reusable';

@Injectable()
export class HiringStagesService {
  constructor(private readonly hiringStagesRepository: HiringStagesRepository) {}

  async create(dto: HiringStageDto, user: User): Promise<HiringStage> {
    return this.hiringStagesRepository.create(dto, user);
  }

  async findAll(
    where: Prisma.HiringStageWhereInput,
    user: User,
    queryParams?: QueryParams,
  ): Promise<PaginatedServiceResponse<HiringStageResponseDto>> {
    return this.hiringStagesRepository.findAll(where, user, queryParams);
  }

  async findOne(
    where: Prisma.HiringStageWhereUniqueInput,
    user: User,
  ): Promise<HiringStageResponseDto | null> {
    return this.hiringStagesRepository.findOne(where, user);
  }

  async update(
    where: Prisma.HiringStageWhereUniqueInput,
    dto: HiringStageDto,
    user: User,
  ): Promise<HiringStage> {
    return this.hiringStagesRepository.update(where, dto, user);
  }

  async delete(where: Prisma.HiringStageWhereUniqueInput, user: User): Promise<void> {
    await this.hiringStagesRepository.delete(where, user);
  }
}
