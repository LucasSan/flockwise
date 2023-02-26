import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateScoreRangeDto } from './dto/create-score-range.dto';
import { UpdateScoreRangeDto } from './dto/update-score-range.dto';

@Injectable()
export class ScoreRangesService {
  constructor(private readonly prisma: PrismaService) {}
  async create(createScoreRangeDto: CreateScoreRangeDto) {
    const scoreRange = await this.prisma.scoreRange.create({
      data: createScoreRangeDto,
    });
    return scoreRange;
  }

  async findAll() {
    const scoreRanges = await this.prisma.scoreRange.findMany();
    return scoreRanges;
  }

  async findOne(id: number) {
    const scoreRange = await this.prisma.scoreRange.findFirst({
      where: { id },
    });
    return scoreRange;
  }

  async update(id: number, updateScoreRangeDto: UpdateScoreRangeDto) {
    const scoreRange = await this.prisma.scoreRange.update({
      where: { id },
      data: updateScoreRangeDto,
    });
    return scoreRange;
  }

  async remove(id: number) {
    const scoreRange = await this.prisma.scoreRange.delete({
      where: { id },
    });
    return scoreRange;
  }
}
