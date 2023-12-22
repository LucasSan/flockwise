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

  async findAll() {
    return this.userPerfilsRepository.findAll();
  }

  async findOne(id: number) {
    return this.userPerfilsRepository.findOne(id);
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
