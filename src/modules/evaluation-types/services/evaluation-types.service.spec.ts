import { Test, TestingModule } from '@nestjs/testing';
import { EvaluationTypeEnum, Prisma } from '@prisma/client';
import { mockCurrentUser } from '@modules/users/mocks/users.service.mock';
import { User } from '@modules/users/entities/user.entity';
import { EvaluationTypesService } from './evaluation-types.service';
import { EvaluationTypesRepository } from '../repository/evaluation-type.repository';
import { EvaluationTypeDto } from '../dto/evaluation-type.dto';
import {
  mockFindAllEvaluationTypes,
  mockFindOneEvaluationType,
} from '../mocks/evaluation-types.repository.mock';

describe('EvaluationTypesService', () => {
  let service: EvaluationTypesService;
  let repo: EvaluationTypesRepository;
  const currentUser: User = mockCurrentUser();

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EvaluationTypesService,
        {
          provide: EvaluationTypesRepository,
          useValue: {
            create: jest.fn(),
            findAll: jest.fn(),
            findOne: jest.fn(),
            update: jest.fn(),
            delete: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<EvaluationTypesService>(EvaluationTypesService);
    repo = module.get<EvaluationTypesRepository>(EvaluationTypesRepository);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a evaluation types', async () => {
    const evaluationTypeDto: EvaluationTypeDto = {
      name: EvaluationTypeEnum.AUTO,
      weight: 1,
    };
    const evaluationType = mockFindOneEvaluationType();
    jest.spyOn(repo, 'create').mockResolvedValue(evaluationType);

    expect(await service.create(evaluationTypeDto, currentUser)).toEqual(
      evaluationType,
    );
    expect(repo.create).toHaveBeenCalledTimes(1);
  });

  it('should find all evaluation types', async () => {
    const evaluationTypes = mockFindAllEvaluationTypes();
    jest
      .spyOn(repo, 'findAll')
      .mockResolvedValue({ data: evaluationTypes, total: 1 });

    expect(await service.findAll(currentUser)).toEqual({
      data: evaluationTypes,
      total: 1,
    });
    expect(repo.findAll).toHaveBeenCalledTimes(1);
  });

  it('should find one evaluation type', async () => {
    const evaluationType = mockFindOneEvaluationType();
    const where: Prisma.EvaluationTypeWhereUniqueInput = { id: 1 };
    jest.spyOn(repo, 'findOne').mockResolvedValue(evaluationType);

    expect(await service.findOne(where, currentUser)).toEqual(evaluationType);
    expect(repo.findOne).toHaveBeenCalledTimes(1);
  });

  it('should update a evaluation type', async () => {
    const evaluationTypeDto: EvaluationTypeDto = {
      name: EvaluationTypeEnum.AUTO,
      weight: 1,
    };
    const evaluationType = mockFindOneEvaluationType();
    const where: Prisma.EvaluationTypeWhereUniqueInput = { id: 1 };
    jest.spyOn(repo, 'update').mockResolvedValue(evaluationType);

    expect(await service.update(where, evaluationTypeDto, currentUser)).toEqual(
      evaluationType,
    );
    expect(repo.update).toHaveBeenCalledTimes(1);
  });

  it('should delete a evaluation type', async () => {
    const where: Prisma.EvaluationTypeWhereUniqueInput = {
      id: 1,
    };
    jest.spyOn(repo, 'delete').mockResolvedValue();

    await service.delete(where, currentUser);
    expect(repo.delete).toHaveBeenCalledTimes(1);
  });
});
