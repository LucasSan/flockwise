import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { User } from '../users/entities/user.entity';
import { CreateEvaluationTypeDto } from './dto/create-evaluation-type.dto';
import { UpdateEvaluationTypeDto } from './dto/update-evaluation-type.dto';

@Injectable()
export class EvaluationTypesService {
  constructor(private readonly prisma: PrismaService) {}
  async create(createEvaluationTypeDto: CreateEvaluationTypeDto, user: User) {
    const evaluationType = await this.prisma.evaluationType.create({
      data: {
        ...createEvaluationTypeDto,
        ...(user.perfilId !== 3 && { organizationId: user.organizationId }),
      },
    });
    return evaluationType;
  }

  async findAll(user: User) {
    const evaluationTypes = await this.prisma.evaluationType.findMany({
      where: {
        ...(user.perfilId !== 3 && { organizationId: user.organizationId }),
      },
    });
    return evaluationTypes;
  }

  async findOne(id: number, user: User) {
    const evaluationType = await this.prisma.evaluationType.findFirst({
      where: {
        id,
        ...(user.perfilId !== 3 && { organizationId: user.organizationId }),
      },
    });
    return evaluationType;
  }

  async update(
    id: number,
    updateEvaluationTypeDto: UpdateEvaluationTypeDto,
    user: User,
  ) {
    const evaluationType = await this.prisma.evaluationType.update({
      where: {
        id,
        ...(user.perfilId !== 3 && { organizationId: user.organizationId }),
      },
      data: updateEvaluationTypeDto,
    });
    return evaluationType;
  }

  async remove(id: number, user: User) {
    const evaluationType = await this.prisma.evaluationType.delete({
      where: {
        id,
        ...(user.perfilId !== 3 && { organizationId: user.organizationId }),
      },
    });
    return evaluationType;
  }
}
