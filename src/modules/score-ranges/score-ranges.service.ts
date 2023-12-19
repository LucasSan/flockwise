import { Injectable } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { CreateScoreRangeDto } from './dto/create-score-range.dto';
import { UpdateScoreRangeDto } from './dto/update-score-range.dto';
import { ScoreRange } from '@prisma/client';

@Injectable()
export class ScoreRangesService {
  constructor(private readonly prisma: PrismaService) {}
  async create(createScoreRangeDto: CreateScoreRangeDto): Promise<ScoreRange> {
    const scoreRange = await this.prisma.scoreRange.create({
      data: createScoreRangeDto,
    });
    return scoreRange;
  }

  async findAll(): Promise<Array<ScoreRange>> {
    const scoreRanges = await this.prisma.scoreRange.findMany();
    return scoreRanges;
  }

  async findOne(id: number): Promise<ScoreRange> {
    const scoreRange = await this.prisma.scoreRange.findFirst({
      where: { id },
    });
    return scoreRange;
  }

  async update(
    id: number,
    updateScoreRangeDto: UpdateScoreRangeDto,
  ): Promise<ScoreRange> {
    const scoreRange = await this.prisma.scoreRange.update({
      where: { id },
      data: updateScoreRangeDto,
    });
    return scoreRange;
  }

  async remove(id: number): Promise<ScoreRange> {
    const scoreRange = await this.prisma.scoreRange.delete({
      where: { id },
    });
    return scoreRange;
  }
}
