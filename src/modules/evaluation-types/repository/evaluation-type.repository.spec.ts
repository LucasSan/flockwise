import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '@database/prisma.service';
import { EvaluationTypeEnum, Prisma } from '@prisma/client';
import { EvaluationTypesRepository } from './evaluation-type.repository';
import { mockCurrentUser } from '@modules/users/mocks/users.service.mock';
import {
  mockFindAllEvaluationTypes,
  mockFindOneEvaluationType,
} from '../mocks/evaluation-types.repository.mock';
import { EvaluationTypeDto } from '../dto/evaluation-type.dto';

describe('EvaluationTypesRepository', () => {
  let repository: EvaluationTypesRepository;
  let prisma: PrismaService;
  const currentUser = mockCurrentUser();

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EvaluationTypesRepository,
        {
          provide: PrismaService,
          useValue: {
            evaluationType: {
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

    repository = module.get<EvaluationTypesRepository>(
      EvaluationTypesRepository,
    );
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(repository).toBeDefined();
  });

  it('should create a evaluation type', async () => {
    const evaluationTypeDto: EvaluationTypeDto = {
      name: EvaluationTypeEnum.AUTO,
      weight: 1,
    };
    const mockEvaluationType = mockFindOneEvaluationType();
    jest
      .spyOn(prisma.evaluationType, 'create')
      .mockResolvedValue(mockEvaluationType);

    expect(await repository.create(evaluationTypeDto, currentUser)).toEqual(
      mockEvaluationType,
    );
    expect(prisma.evaluationType.create).toHaveBeenCalledTimes(1);
  });

  it('should find all evaluation types', async () => {
    const evaluationTypes = mockFindAllEvaluationTypes();
    jest
      .spyOn(prisma.evaluationType, 'findMany')
      .mockResolvedValue(evaluationTypes);

    expect(await repository.findAll(currentUser)).toEqual({
      data: evaluationTypes,
      total: 1,
    });
    expect(prisma.evaluationType.findMany).toHaveBeenCalledTimes(1);
  });

  it('should find one evaluation type', async () => {
    const evaluationType = mockFindOneEvaluationType();
    const where: Prisma.EvaluationTypeWhereUniqueInput = { id: 1 };
    jest
      .spyOn(prisma.evaluationType, 'findUnique')
      .mockResolvedValue(evaluationType);

    expect(await repository.findOne(where, currentUser)).toEqual(
      evaluationType,
    );
    expect(prisma.evaluationType.findUnique).toHaveBeenCalledTimes(1);
  });

  it('should update a evaluation type', async () => {
    const EvaluationTypeDto: EvaluationTypeDto = {
      name: EvaluationTypeEnum.AUTO,
      weight: 1,
    };
    const where: Prisma.EvaluationTypeWhereUniqueInput = { id: 1 };
    const mockEvaluationType = mockFindOneEvaluationType();
    jest
      .spyOn(prisma.evaluationType, 'update')
      .mockResolvedValue(mockEvaluationType);

    expect(
      await repository.update(where, EvaluationTypeDto, currentUser),
    ).toEqual(mockEvaluationType);
    expect(prisma.evaluationType.update).toHaveBeenCalledWith({
      where,
      data: EvaluationTypeDto,
    });
  });

  it('should delete a evaluation type', async () => {
    const where: Prisma.EvaluationTypeWhereUniqueInput = { id: 1 };
    const mockEvaluationType = mockFindOneEvaluationType();
    jest
      .spyOn(prisma.evaluationType, 'delete')
      .mockResolvedValue(mockEvaluationType);

    await repository.delete(where, currentUser);
    expect(prisma.evaluationType.delete).toHaveBeenCalledWith({
      where,
    });
  });
});
