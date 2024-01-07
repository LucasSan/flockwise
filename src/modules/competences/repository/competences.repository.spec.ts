import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '@database/prisma.service';
import { CompetencesRepository } from './competences.repository';
import { CompetenceDto } from '../dto/competence.dto';
import { Prisma } from '@prisma/client';
import {
  mockCreate,
  mockFindMany,
  mockFindOne,
} from '../mocks/competences.repository.mock';

describe('CompetencesRepository', () => {
  let repository: CompetencesRepository;
  let prisma: PrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CompetencesRepository,
        {
          provide: PrismaService,
          useValue: {
            competences: {
              create: jest.fn(),
              findMany: jest.fn(),
              findUnique: jest.fn(),
              update: jest.fn(),
              delete: jest.fn(),
              count: jest.fn(() => 1),
            },
          },
        },
      ],
    }).compile();

    repository = module.get<CompetencesRepository>(CompetencesRepository);
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(repository).toBeDefined();
  });

  it('should create a competence', async () => {
    const competenceDto: CompetenceDto = {
      name: 'Team Work',
      roleId: 1,
    };
    const competence = mockCreate();
    jest.spyOn(prisma.competences, 'create').mockResolvedValue(competence);

    expect(await repository.create(competenceDto)).toEqual(competence);
    expect(prisma.competences.create).toHaveBeenCalledWith({
      data: competenceDto,
    });
  });

  it('should find all competences', async () => {
    const competences = mockFindMany();
    const where: Prisma.CompetencesWhereInput = { id: 1 };
    jest.spyOn(prisma.competences, 'findMany').mockResolvedValue(competences);

    expect(await repository.findAll(where)).toEqual({
      data: competences,
      total: 1,
    });
    expect(prisma.competences.findMany).toHaveBeenCalledTimes(1);
  });

  it('should find one competence', async () => {
    const competence = mockFindOne();
    const where: Prisma.CompetencesWhereUniqueInput = { id: 1 };
    jest.spyOn(prisma.competences, 'findUnique').mockResolvedValue(competence);

    expect(await repository.findOne(where)).toEqual(competence);
    expect(prisma.competences.findUnique).toHaveBeenCalledTimes(1);
  });

  it('should update a competence', async () => {
    const competenceDto: CompetenceDto = {
      name: 'Team Work',
      roleId: 1,
    };
    const competence = mockCreate();
    const where: Prisma.CompetencesWhereUniqueInput = { id: 1 };
    jest.spyOn(prisma.competences, 'update').mockResolvedValue(competence);

    expect(await repository.update(where, competenceDto)).toEqual(competence);
    expect(prisma.competences.update).toHaveBeenCalledWith({
      where,
      data: competenceDto,
    });
  });

  it('should delete a competence', async () => {
    const where: Prisma.CompetencesWhereUniqueInput = { id: 1 };
    jest.spyOn(prisma.competences, 'delete').mockResolvedValue(mockFindOne());

    await repository.delete(where);
    expect(prisma.competences.delete).toHaveBeenCalledWith({ where });
  });
});
