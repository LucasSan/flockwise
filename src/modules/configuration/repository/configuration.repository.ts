import { Injectable } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';

export interface OrgWithFeatures {
  id: number;
  name: string;
  features: { id: number; name: string; isActive: boolean }[];
}

@Injectable()
export class ConfigurationRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAllOrganizations(): Promise<OrgWithFeatures[]> {
    const orgs = await this.prisma.organization.findMany({
      select: {
        id: true,
        name: true,
        feature: {
          select: { id: true, name: true, isActive: true },
          orderBy: { name: 'asc' },
        },
      },
      orderBy: { name: 'asc' },
    });

    return orgs.map((o) => ({ id: o.id, name: o.name, features: o.feature }));
  }

  async findOrgFeatures(
    orgId: number,
  ): Promise<{ id: number; name: string; isActive: boolean }[]> {
    return this.prisma.feature.findMany({
      where: { organizationId: orgId },
      select: { id: true, name: true, isActive: true },
      orderBy: { name: 'asc' },
    });
  }

  async updateFeature(
    featureId: number,
    orgId: number,
    isActive: boolean,
  ): Promise<{ id: number; name: string; isActive: boolean } | null> {
    const feature = await this.prisma.feature.findFirst({
      where: { id: featureId, organizationId: orgId },
    });
    if (!feature) return null;

    return this.prisma.feature.update({
      where: { id: featureId },
      data: { isActive },
      select: { id: true, name: true, isActive: true },
    });
  }

  async updateManyFeaturesByName(
    orgId: number,
    names: string[],
    isActive: boolean,
  ): Promise<void> {
    if (!names.length) return;
    await this.prisma.feature.updateMany({
      where: { organizationId: orgId, name: { in: names } },
      data: { isActive },
    });
  }

  async findFeatureNamesForOrg(orgId: number): Promise<{ id: number; name: string; isActive: boolean }[]> {
    return this.prisma.feature.findMany({
      where: { organizationId: orgId },
      select: { id: true, name: true, isActive: true },
    });
  }
}
