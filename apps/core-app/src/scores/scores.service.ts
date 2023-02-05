import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateScoreDto } from './dto/create-score.dto';
import { UpdateScoreDto } from './dto/update-score.dto';

@Injectable()
export class ScoresService {
  constructor(private readonly prisma: PrismaService) {}
  async create(createScoreDto: CreateScoreDto) {}

  async findAll() {}

  async findOne(id: number) {
    return `This action returns a #${id} score`;
  }

  async update(id: number, updateScoreDto: UpdateScoreDto) {
    return `This action updates a #${id} score`;
  }

  async remove(id: number) {
    return `This action removes a #${id} score`;
  }
}
