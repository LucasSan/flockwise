import { Injectable } from '@nestjs/common';
import { UserPerfilDto } from '../dto/user-perfil.dto';
import { Prisma, UserPerfil } from '@prisma/client';
import { UserPerfilsRepository } from '../repository/user-perfils.repository';
import { User } from '@modules/users/entities/user.entity';

@Injectable()
export class UserPerfilsService {
  constructor(private readonly userPerfilsRepository: UserPerfilsRepository) {}
  async create(data: UserPerfilDto, user: User): Promise<UserPerfil> {
    return this.userPerfilsRepository.create(data, user);
  }

  async findAll(user: User) {
    return this.userPerfilsRepository.findAll(user);
  }

  async findOne(where: Prisma.UserPerfilWhereInput) {
    return this.userPerfilsRepository.findOne(where);
  }

  async update(
    where: Prisma.UserPerfilWhereUniqueInput,
    data: UserPerfilDto,
  ): Promise<UserPerfil> {
    return this.userPerfilsRepository.update(where, data);
  }

  async delete(where: Prisma.UserPerfilWhereUniqueInput): Promise<void> {
    await this.userPerfilsRepository.delete(where);
  }
}
