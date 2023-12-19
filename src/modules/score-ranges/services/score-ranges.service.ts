import { Injectable } from '@nestjs/common';
import { ScoreRangeDto } from '../dto/score-range.dto';
import { Prisma, ScoreRange } from '@prisma/client';
import { ScoreRangesRepository } from '../repository/score-ranges.repository';

@Injectable()
export class ScoreRangesService {
  constructor(private readonly scoreRangesRepository: ScoreRangesRepository) {}
  async create(data: ScoreRangeDto): Promise<ScoreRange> {
    return this.scoreRangesRepository.create(data);
  }

  async findAll(
    where: Prisma.ScoreRangeWhereInput,
  ): Promise<Array<ScoreRange>> {
    return this.scoreRangesRepository.findAll(where);
  }

  async findOne(where: Prisma.ScoreRangeWhereUniqueInput): Promise<ScoreRange> {
    return this.scoreRangesRepository.findOne(where);
  }

  async update(
    where: Prisma.ScoreRangeWhereUniqueInput,
    data: ScoreRangeDto,
  ): Promise<ScoreRange> {
    return this.scoreRangesRepository.update(where, data);
  }

  async delete(where: Prisma.ScoreRangeWhereUniqueInput): Promise<void> {
    await this.scoreRangesRepository.delete(where);
  }
}
