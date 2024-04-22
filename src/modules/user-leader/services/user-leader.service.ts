import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { UserLeaderRepository } from '../repository/user-leader.repository';
import { UserLeaderDto } from '../dto/user-leader.dto';

@Injectable()
export class UserLeaderService {
  constructor(private readonly userLeaderRepository: UserLeaderRepository) {}
  async create(data: UserLeaderDto) {
    return this.userLeaderRepository.create(data);
  }

  async findAll(where?: Prisma.UserLeaderWhereInput) {
    return this.userLeaderRepository.findAll(where);
  }

  async findOne(where: Prisma.UserLeaderWhereInput) {
    return this.userLeaderRepository.findOne(where);
  }

  async update(where: Prisma.UserLeaderWhereUniqueInput, data: UserLeaderDto) {
    return this.userLeaderRepository.update(where, data);
  }

  async delete(where: Prisma.UserLeaderWhereUniqueInput) {
    await this.userLeaderRepository.delete(where);
  }
}
