import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateIdpDto } from './dto/create-idp.dto';
import { UpdateIdpDto } from './dto/update-idp.dto';

@Injectable()
export class IdpsService {
  constructor(private readonly prisma: PrismaService) {}
  async create(createIdpDto: CreateIdpDto) {
    const idp = await this.prisma.userIDP.create({
      data: createIdpDto,
    });
    return idp;
  }

  async findAll() {
    const idps = await this.prisma.userIDP.findMany();
    return idps;
  }

  async findOne(id: number) {
    const idp = await this.prisma.userIDP.findFirst({
      where: { id },
    });
    return idp;
  }

  async update(id: number, updateIdpDto: UpdateIdpDto) {
    const idp = await this.prisma.userIDP.update({
      where: { id },
      data: updateIdpDto,
    });
    return idp;
  }

  async remove(id: number) {
    const idp = await this.prisma.userIDP.delete({
      where: { id },
    });
    return idp;
  }
}
