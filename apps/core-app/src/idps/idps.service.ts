import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateIdpDto } from './dto/create-idp.dto';
import { UpdateIdpDto } from './dto/update-idp.dto';
import { UserIDP } from '@prisma/client';

@Injectable()
export class IdpsService {
  constructor(private readonly prisma: PrismaService) {}
  async create(createIdpDto: CreateIdpDto): Promise<UserIDP> {
    const idp = await this.prisma.userIDP.create({
      data: createIdpDto,
    });
    return idp;
  }

  async findAll(): Promise<Array<UserIDP>> {
    const idps = await this.prisma.userIDP.findMany();
    return idps;
  }

  async findOne(id: number): Promise<UserIDP> {
    const idp = await this.prisma.userIDP.findFirst({
      where: { id },
    });
    return idp;
  }

  async update(id: number, updateIdpDto: UpdateIdpDto): Promise<UserIDP> {
    const idp = await this.prisma.userIDP.update({
      where: { id },
      data: updateIdpDto,
    });
    return idp;
  }

  async remove(id: number): Promise<UserIDP> {
    const idp = await this.prisma.userIDP.delete({
      where: { id },
    });
    return idp;
  }
}
