import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '@database/prisma.service';
import { Prisma } from '@prisma/client';
import { EvaluationItemCompetencesRepository } from './evaluation-item-competences.repository';
import { EvaluationItemCompetenceDto } from '../dto/evaluation-item-competence.dto';
import {
  mockFindAll,
  mockFindOne,
} from '../mocks/evaluation-item-competences.repository.mock';

describe('EvaluationItemCompetencesRepository', () => {
  let repository: EvaluationItemCompetencesRepository;
  let prisma: PrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EvaluationItemCompetencesRepository,
        {
          provide: PrismaService,
          useValue: {
            evaluationItemCompetences: {
              createMany: jest.fn(),
              findMany: jest.fn(),
              findUnique: jest.fn(),
              updateMany: jest.fn(),
              deleteMany: jest.fn(),
            },
          },
        },
      ],
    }).compile();

    repository = module.get<EvaluationItemCompetencesRepository>(
      EvaluationItemCompetencesRepository,
    );
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(repository).toBeDefined();
  });

  it('should create a evaluation item competence', async () => {
    const evaluationItemCompetenceDto: Array<EvaluationItemCompetenceDto> = [
      {
        evaluationId: 1,
        itemCompetenceId: 1,
        scoreRangeId: 1,
      },
    ];
    jest
      .spyOn(prisma.evaluationItemCompetences, 'createMany')
      .mockResolvedValue({ count: 1 });

    expect(await repository.createMany(evaluationItemCompetenceDto)).toEqual({
      count: 1,
    });
    expect(prisma.evaluationItemCompetences.createMany).toHaveBeenCalledTimes(
      1,
    );
  });

  it('should find all evaluation item competences', async () => {
    const where: Prisma.EvaluationItemCompetencesWhereUniqueInput = { id: 1 };
    const evaluationItemCompetences = mockFindAll();
    jest
      .spyOn(prisma.evaluationItemCompetences, 'findMany')
      .mockResolvedValue(evaluationItemCompetences);

    expect(await repository.findAll(where)).toEqual(evaluationItemCompetences);
    expect(prisma.evaluationItemCompetences.findMany).toHaveBeenCalledTimes(1);
  });

  it('should find one evaluation item competence', async () => {
    const evaluationItemCompetence = mockFindOne();
    const where: Prisma.EvaluationItemCompetencesWhereUniqueInput = { id: 1 };
    jest
      .spyOn(prisma.evaluationItemCompetences, 'findUnique')
      .mockResolvedValue(evaluationItemCompetence);

    expect(await repository.findOne(where)).toEqual(evaluationItemCompetence);
    expect(prisma.evaluationItemCompetences.findUnique).toHaveBeenCalledTimes(
      1,
    );
  });

  it('should update a evaluation item competence', async () => {
    const evaluationItemCompetenceDto: EvaluationItemCompetenceDto = {
      evaluationId: 1,
      itemCompetenceId: 1,
      scoreRangeId: 1,
    };
    const where: Prisma.EvaluationItemCompetencesWhereUniqueInput = { id: 1 };
    jest
      .spyOn(prisma.evaluationItemCompetences, 'updateMany')
      .mockResolvedValue({ count: 1 });

    expect(await repository.update(where, evaluationItemCompetenceDto)).toEqual(
      { count: 1 },
    );
    expect(prisma.evaluationItemCompetences.updateMany).toHaveBeenCalledWith({
      where,
      data: evaluationItemCompetenceDto,
    });
  });

  it('should delete a evaluation item competence', async () => {
    const where: Prisma.EvaluationItemCompetencesWhereUniqueInput = { id: 1 };
    jest
      .spyOn(prisma.evaluationItemCompetences, 'deleteMany')
      .mockResolvedValue({ count: 1 });

    await repository.delete(where);
    expect(prisma.evaluationItemCompetences.deleteMany).toHaveBeenCalledWith({
      where,
    });
  });
});
