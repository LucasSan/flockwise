import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateEvaluationTypeDto } from './dto/create-evaluation-type.dto';
import { UpdateEvaluationTypeDto } from './dto/update-evaluation-type.dto';

@Injectable()
export class EvaluationTypesService {
  constructor(private readonly prisma: PrismaService) {}
  async create(createEvaluationTypeDto: CreateEvaluationTypeDto) {
    const evaluationType = await this.prisma.evaluationType.create({
      data: createEvaluationTypeDto,
    });
    return evaluationType;
  }

  async findAll() {
    const evaluationTypes = await this.prisma.evaluationType.findMany();
    return evaluationTypes;
  }

  async findOne(id: number) {
    const evaluationType = await this.prisma.evaluationType.findFirst({
      where: { id },
    });
    return evaluationType;
  }

  async update(id: number, updateEvaluationTypeDto: UpdateEvaluationTypeDto) {
    return `This action updates a #${id} evaluationType`;
  }

  async remove(id: number) {
    const evaluationType = await this.prisma.evaluationType.delete({
      where: { id },
    });
    return evaluationType;
  }
}
