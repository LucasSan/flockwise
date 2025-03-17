import { Injectable } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { ItemCompetenceDto } from '../dto/item-competence.dto';
import { ItemCompetences, Prisma } from '@prisma/client';
import { QueryParams } from '@common/interfaces/reusable';
import { User } from '@modules/users/entities/user.entity';

@Injectable()
export class ItemCompetencesRepository {
  constructor(private readonly prisma: PrismaService) {}
  async create(data: ItemCompetenceDto): Promise<ItemCompetences> {
    const pairsWeight = await this.prisma.evaluationType.findFirst({
      where: {
        name: 'PAIR',
      },
    });
    data.finalWeight =
      (data.autoWeight +
        data.leaderWeight +
        (!!pairsWeight?.weight ? data.pairsWeight : 0)) /
        200 +
      (!!pairsWeight?.weight ? 100 : 0);

    const { rolesId, ...rest } = data;
    const result = await this.prisma.itemCompetences.create({
      data: {
        ...rest,
      },
    });

    for (const item of rolesId) {
      const rolesCompetence = await this.prisma.rolesCompetence.create({
        data: {
          competenceId: data.competenceId,
          roleId: item,
        },
      });

      await this.prisma.rolesItemCompetence.create({
        data: {
          rolesCompetenceId: rolesCompetence.id,
          itemCompetenceId: result.id,
        },
      });
    }

    return result;
  }

  async findAll(
    where: Prisma.ItemCompetencesWhereInput,
    user: User,
    queryParams?: QueryParams,
  ) {
    const { orderBy, pagination } = queryParams ?? {};

    const countTotal = await this.prisma.itemCompetences.count({
      where: {
        ...where,
        rolesItemCompetence: {
          some: {
            rolesCompetences: {
              roles: {
                department: {
                  organizationId: user.organizationId,
                },
              },
            },
          },
        },
      },
    });
    const data = await this.prisma.itemCompetences.findMany({
      take: pagination?.limit ? +pagination.limit : undefined,
      skip: pagination?.offset ? +pagination.offset : undefined,
      orderBy,
      select: {
        id: true,
        name: true,
        autoWeight: true,
        leaderWeight: true,
        pairsWeight: true,
        competence: {
          select: {
            id: true,
            name: true,
          },
        },
        rolesItemCompetence: {
          select: {
            id: true,
            rolesCompetences: {
              select: {
                id: true,
                roles: {
                  select: {
                    id: true,
                    name: true,
                  },
                },
              },
            },
          },
        },
      },
      where: {
        ...where,
        rolesItemCompetence: {
          some: {
            rolesCompetences: {
              roles: {
                department: {
                  organizationId: user.organizationId,
                },
              },
            },
          },
        },
      },
    });

    return {
      data: data || [],
      total: countTotal,
    };
  }

  async findOne(where: Prisma.ItemCompetencesWhereUniqueInput) {
    return this.prisma.itemCompetences.findUnique({
      select: {
        id: true,
        name: true,
        autoWeight: true,
        leaderWeight: true,
        pairsWeight: true,
        competence: {
          select: {
            id: true,
            name: true,
          },
        },
        rolesItemCompetence: {
          select: {
            id: true,
            rolesCompetences: {
              select: {
                id: true,
                roles: {
                  select: {
                    id: true,
                    name: true,
                  },
                },
              },
            },
          },
        },
      },
      where,
    });
  }

  async update(
    where: Prisma.ItemCompetencesWhereUniqueInput,
    data: ItemCompetenceDto,
  ): Promise<ItemCompetences> {
    const pairsWeight = await this.prisma.evaluationType.findFirst({
      where: {
        name: 'PAIR',
      },
    });
    data.finalWeight =
      (data.autoWeight +
        data.leaderWeight +
        (!!pairsWeight?.weight ? data.pairsWeight : 0)) /
        200 +
      (!!pairsWeight?.weight ? 100 : 0);

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { rolesId, ...rest } = data;
    await this.updateRolesItemCompetence(rolesId, where.id, rest.competenceId);

    return this.prisma.itemCompetences.update({
      where,
      data: rest,
    });
  }

  async updateRolesItemCompetence(
    rolesId: Array<number>,
    itemCompetenceId: number,
    competenceId: number,
  ) {
    const toDelete = await this.prisma.rolesItemCompetence.findMany({
      where: {
        itemCompetenceId,
        rolesCompetences: {
          roleId: {
            notIn: rolesId,
          },
        },
      },
    });

    const toCreate = await this.prisma.rolesItemCompetence.findMany({
      select: {
        rolesCompetences: {
          select: {
            roleId: true,
          },
        },
      },
      where: {
        itemCompetenceId,
        rolesCompetences: {
          roleId: {
            in: rolesId,
          },
        },
      },
    });

    if (toCreate.length) {
      const currentRolesIds = toCreate.map(
        (item) => item.rolesCompetences.roleId,
      );

      // get the rolesId that are not in the currentRolesIds and add them
      const newRolesIds = rolesId.filter(
        (item) => !currentRolesIds.includes(item),
      );

      for (const roleCompetenceId of newRolesIds) {
        const newRoleCompetence = await this.prisma.rolesCompetence.create({
          data: {
            roleId: roleCompetenceId,
            competenceId,
          },
        });

        await this.prisma.rolesItemCompetence.createMany({
          data: {
            itemCompetenceId,
            rolesCompetenceId: newRoleCompetence.id,
          },
        });
      }
    }

    if (toDelete.length) {
      await this.prisma.rolesItemCompetence.deleteMany({
        where: {
          id: {
            in: toDelete.map((item) => item.id),
          },
        },
      });
    }
  }

  async delete(where: Prisma.ItemCompetencesWhereUniqueInput): Promise<void> {
    await this.prisma.itemCompetences.delete({
      where,
    });
  }
}
