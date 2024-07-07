import { Injectable } from '@nestjs/common';
import { GroupScoreRangeDto } from '../dto/score-range.dto';
import { Prisma, ScoreRange } from '@prisma/client';
import { ScoreRangesRepository } from '../repository/score-ranges.repository';
import { User } from '@modules/users/entities/user.entity';
import { QueryParams } from '@common/interfaces/reusable';

@Injectable()
export class ScoreRangesService {
  constructor(private readonly scoreRangesRepository: ScoreRangesRepository) {}
  async create(data: GroupScoreRangeDto, user: User): Promise<void> {
    for (const item of data.scores) {
      await this.scoreRangesRepository.create(
        {
          name: data.name,
          scoreName: item.name,
          score: Number(item.score),
        },
        user,
      );
    }
  }

  async findAll(
    where: Prisma.ScoreRangeWhereInput,
    user: User,
    queryParams?: QueryParams,
  ) {
    return this.scoreRangesRepository.findAll(where, user, queryParams);
  }

  async findOne(where: Prisma.ScoreRangeWhereUniqueInput) {
    return this.scoreRangesRepository.findOne(where);
  }

  async update(
    where: Prisma.ScoreRangeWhereUniqueInput,
    data: GroupScoreRangeDto,
  ): Promise<ScoreRange> {
    return this.scoreRangesRepository.update(where, data);
  }

  async delete(where: Prisma.ScoreRangeWhereUniqueInput): Promise<void> {
    await this.scoreRangesRepository.delete(where);
  }
}
