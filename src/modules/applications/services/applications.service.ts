import { Injectable, NotFoundException } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { Application, Prisma } from '@prisma/client';
import { User } from '@modules/users/entities/user.entity';
import { ApplicationDto, MoveStageDto } from '../dto/application.dto';
import { ApplicationResponseDto } from '../dto/applicationResponse.dto';
import { ApplicationsRepository } from '../repository/applications.repository';
import { ApplicationStageChangedEvent } from '../events/application-stage-changed.event';
import { PaginatedServiceResponse, QueryParams } from '@common/interfaces/reusable';

@Injectable()
export class ApplicationsService {
  constructor(
    private readonly applicationsRepository: ApplicationsRepository,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  async create(dto: ApplicationDto, user: User): Promise<Application> {
    return this.applicationsRepository.create(dto, user);
  }

  async findAll(
    where: Prisma.ApplicationWhereInput,
    user: User,
    queryParams?: QueryParams,
  ): Promise<PaginatedServiceResponse<ApplicationResponseDto>> {
    return this.applicationsRepository.findAll(where, user, queryParams);
  }

  async findOne(
    where: Prisma.ApplicationWhereUniqueInput,
    user: User,
  ): Promise<ApplicationResponseDto | null> {
    return this.applicationsRepository.findOne(where, user);
  }

  async update(
    where: Prisma.ApplicationWhereUniqueInput,
    dto: Partial<ApplicationDto>,
    user: User,
  ): Promise<Application> {
    return this.applicationsRepository.update(where, dto, user);
  }

  async moveStage(
    id: number,
    dto: MoveStageDto,
    user: User,
  ): Promise<ApplicationResponseDto> {
    const current = await this.findOne({ id }, user);
    if (!current) throw new NotFoundException('Application not found');

    await this.applicationsRepository.moveStage(id, dto.currentStageId, user);

    this.eventEmitter.emit(
      'application.stage-changed',
      new ApplicationStageChangedEvent(
        user.organizationId,
        id,
        current.candidate.id,
        current.currentStage.id,
        dto.currentStageId,
        current.recruiter.id,
      ),
    );

    return this.findOne({ id }, user);
  }

  async delete(where: Prisma.ApplicationWhereUniqueInput, user: User): Promise<void> {
    await this.applicationsRepository.delete(where, user);
  }
}
