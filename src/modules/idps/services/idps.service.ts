import { Injectable } from '@nestjs/common';
import { IdpDto } from '../dto/idp.dto';
import { Prisma, UserIDP } from '@prisma/client';
import { IdpRepository } from '../repository/idps.repository';
import { IdpResponseDto } from '../dto/idpResponse.dto';

@Injectable()
export class IdpService {
  constructor(private readonly idpRepository: IdpRepository) {}
  async create(data: IdpDto): Promise<UserIDP> {
    return this.idpRepository.create(data);
  }

  async findAll(
    where: Prisma.UserIDPWhereInput,
  ): Promise<Array<IdpResponseDto>> {
    return this.idpRepository.findAll(where);
  }

  async findOne(
    where: Prisma.UserIDPWhereUniqueInput,
  ): Promise<IdpResponseDto | null> {
    return this.idpRepository.findOne(where);
  }

  async update(
    where: Prisma.UserIDPWhereUniqueInput,
    data: IdpDto,
  ): Promise<UserIDP> {
    return this.idpRepository.update(where, data);
  }

  async delete(where: Prisma.UserIDPWhereUniqueInput): Promise<void> {
    await this.idpRepository.delete(where);
  }
}
