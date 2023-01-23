import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class UsersService {
  async create(createUserDto: CreateUserDto) {
    const prisma = new PrismaClient();
    const user = await prisma.user.create({
      data: createUserDto,
    });
    return user;
  }

  async findAll() {
    const prisma = new PrismaClient();
    const users = await prisma.user.findMany();
    return users;
  }

  async findOne(id: number) {
    const prisma = new PrismaClient();
    const user = await prisma.user.findFirst({ where: { id } });
    return user;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  async remove(id: number) {
    const prisma = new PrismaClient();
    const user = await prisma.user.delete({ where: { id } });
    return user;
  }
}
