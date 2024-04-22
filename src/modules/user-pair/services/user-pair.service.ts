import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { UserPairRepository } from '../repository/user-pair.repository';
import { UserPairDto } from '../dto/user-pair.dto';

@Injectable()
export class UserPairService {
  constructor(private readonly userPairRepository: UserPairRepository) {}
  async create(data: UserPairDto) {
    return this.userPairRepository.create(data);
  }

  async findAll(where?: Prisma.UserPairsWhereInput) {
    return this.userPairRepository.findAll(where);
  }

  async findOne(where: Prisma.UserPairsWhereInput) {
    return this.userPairRepository.findOne(where);
  }

  async update(where: Prisma.UserPairsWhereUniqueInput, data: UserPairDto) {
    return this.userPairRepository.update(where, data);
  }

  async delete(where: Prisma.UserPairsWhereUniqueInput) {
    await this.userPairRepository.delete(where);
  }
}
