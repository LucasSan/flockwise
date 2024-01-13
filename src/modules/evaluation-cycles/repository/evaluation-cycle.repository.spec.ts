import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '@database/prisma.service';
import { Prisma } from '@prisma/client';
import {
  mockCreateRepositoryEvaluationCycle,
  mockFindAllRepositoryEvaluationCycles,
  mockFindOneRepositoryEvaluationCycle,
} from '../mocks/evaluation-cycles.repository.mock';
import { EvaluationCyclesRepository } from './evaluation-cycle.repository';
import { EvaluationCycleDto } from '../dto/evaluation-cycle.dto';
import { mockCurrentUser } from '@modules/users/mocks/users.service.mock';
import { User } from '@modules/users/entities/user.entity';

describe('EvaluationCyclesRepository', () => {
  let repository: EvaluationCyclesRepository;
  let prisma: PrismaService;
  const currentUser: User = mockCurrentUser();

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EvaluationCyclesRepository,
        {
          provide: PrismaService,
          useValue: {
            evaluationCycle: {
              create: jest.fn(),
              findMany: jest.fn(),
              findUnique: jest.fn(),
              update: jest.fn(),
              delete: jest.fn(),
              count: jest.fn(),
            },
          },
        },
      ],
    }).compile();

    repository = module.get<EvaluationCyclesRepository>(
      EvaluationCyclesRepository,
    );
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(repository).toBeDefined();
  });

  it('should create a evaluation cycle', async () => {
    const evaluationCycleDto: EvaluationCycleDto = {
      name: 'Evaluation Cycle',
      description: 'Description',
      cycleStartAt: new Date(),
      cycleEndAt: new Date(),
    };
    const evaluationCycle = mockCreateRepositoryEvaluationCycle();
    jest
      .spyOn(prisma.evaluationCycle, 'create')
      .mockResolvedValue(evaluationCycle);

    expect(await repository.create(evaluationCycleDto, currentUser)).toEqual(
      evaluationCycle,
    );
    expect(prisma.evaluationCycle.create).toHaveBeenCalledTimes(1);
  });

  it('should find all evaluation cycles', async () => {
    const evaluationCycles = mockFindAllRepositoryEvaluationCycles();
    jest
      .spyOn(prisma.evaluationCycle, 'findMany')
      .mockResolvedValue(evaluationCycles);

    expect(await repository.findAll(currentUser)).toEqual({
      data: evaluationCycles,
    });
    expect(prisma.evaluationCycle.findMany).toHaveBeenCalledTimes(1);
  });

  it('should find one evaluation cycle', async () => {
    const evaluationCycle = mockFindOneRepositoryEvaluationCycle();
    const where: Prisma.EvaluationCycleWhereUniqueInput = { id: 1 };
    jest
      .spyOn(prisma.evaluationCycle, 'findUnique')
      .mockResolvedValue(evaluationCycle);

    expect(await repository.findOne(where, currentUser)).toEqual(
      evaluationCycle,
    );
    expect(prisma.evaluationCycle.findUnique).toHaveBeenCalledTimes(1);
  });

  it('should update a evaluation cycle', async () => {
    const evaluationCycleDto: EvaluationCycleDto = {
      name: 'Evaluation Cycle',
      description: 'Description',
      cycleStartAt: new Date(),
      cycleEndAt: new Date(),
    };
    const evaluationCycle = mockCreateRepositoryEvaluationCycle();
    const where: Prisma.EvaluationCycleWhereUniqueInput = { id: 1 };
    jest
      .spyOn(prisma.evaluationCycle, 'update')
      .mockResolvedValue(evaluationCycle);

    expect(await repository.update(where, evaluationCycleDto)).toEqual(
      evaluationCycle,
    );
    expect(prisma.evaluationCycle.update).toHaveBeenCalledWith({
      where,
      data: evaluationCycleDto,
    });
  });

  it('should delete a evaluation cycle', async () => {
    const where: Prisma.EvaluationCycleWhereUniqueInput = { id: 1 };
    jest
      .spyOn(prisma.evaluationCycle, 'delete')
      .mockResolvedValue(mockFindOneRepositoryEvaluationCycle());

    await repository.delete(where);
    expect(prisma.evaluationCycle.delete).toHaveBeenCalledWith({ where });
  });
});
