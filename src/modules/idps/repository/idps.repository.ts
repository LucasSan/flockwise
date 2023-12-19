import { Injectable } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { IdpDto } from '../dto/idp.dto';
import { Prisma, UserIDP } from '@prisma/client';

@Injectable()
export class IdpRepository {
  constructor(private readonly prisma: PrismaService) {}
  async create(data: IdpDto): Promise<UserIDP> {
    return this.prisma.userIDP.create({
      data,
    });
  }

  async findAll(where: Prisma.UserIDPWhereInput): Promise<Array<UserIDP>> {
    return this.prisma.userIDP.findMany({ where });
  }

  async findOne(where: Prisma.UserIDPWhereUniqueInput): Promise<UserIDP> {
    return this.prisma.userIDP.findUnique({
      where,
    });
  }

  async update(
    where: Prisma.UserIDPWhereUniqueInput,
    data: IdpDto,
  ): Promise<UserIDP> {
    return this.prisma.userIDP.update({
      where,
      data,
    });
  }

  async delete(where: Prisma.UserIDPWhereUniqueInput): Promise<void> {
    await this.prisma.userIDP.delete({
      where,
    });
  }
}
