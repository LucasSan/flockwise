import { Injectable } from '@nestjs/common';
import { CreateUserDto } from '../dto/create-user.dto';
import { UpdateUserDto } from '../dto/update-user.dto';
import { Prisma } from '@prisma/client';
import { UsersRepository } from '../repository/users.repository';
import { User } from '../entities/user.entity';

@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}
  async create(data: CreateUserDto, user: User) {
    return this.usersRepository.create(data, user);
  }

  async findAll() {
    return this.usersRepository.findAll();
  }

  async findOne(where: Prisma.UserWhereUniqueInput) {
    return this.usersRepository.findOne(where);
  }

  async findOneByEmail(where: Prisma.UserWhereInput) {
    return this.usersRepository.findOneByEmail(where);
  }

  async getPermissionsByUserId(where: Prisma.UserWhereUniqueInput) {
    return this.usersRepository.getPermissionsByUserId(where);
  }

  async update(where: Prisma.UserWhereUniqueInput, data: UpdateUserDto) {
    return this.usersRepository.update(where, data);
  }

  async delete(where: Prisma.UserWhereUniqueInput): Promise<void> {
    await this.usersRepository.delete(where);
  }
}
