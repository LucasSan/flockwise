import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateUserPerfilDto } from './dto/create-user-perfil.dto';
import { UpdateUserPerfilDto } from './dto/update-user-perfil.dto';

@Injectable()
export class UserPerfilsService {
  constructor(private readonly prisma: PrismaService) {}
  async create(createUserPerfilDto: CreateUserPerfilDto) {
    const userPerfil = await this.prisma.userPerfil.create({
      data: createUserPerfilDto,
    });
    return userPerfil;
  }

  async findAll() {
    const userPerfils = await this.prisma.userPerfil.findMany();
    return userPerfils;
  }

  async findOne(id: number) {
    const userPerfil = await this.prisma.userPerfil.findUnique({
      where: { id },
    });
    return userPerfil;
  }

  async update(id: number, updateUserPerfilDto: UpdateUserPerfilDto) {
    const userPerfil = await this.prisma.userPerfil.update({
      where: { id },
      data: updateUserPerfilDto,
    });
    return userPerfil;
  }

  async remove(id: number) {
    const userPerfil = await this.prisma.userPerfil.delete({
      where: { id },
    });
    return userPerfil;
  }
}
