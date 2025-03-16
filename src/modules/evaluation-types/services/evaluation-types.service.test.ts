import { Test, TestingModule } from '@nestjs/testing';
import { EvaluationTypesRepository } from '../repository/evaluation-type.repository';
import { EvaluationTypesService } from './evaluation-types.service';
import { EvaluationTypeDto } from '../dto/evaluation-type.dto';
import { EvaluationTypeEnum, Prisma } from '@prisma/client';
import { User } from '@modules/users/entities/user.entity';
import { QueryParams } from '@common/interfaces/reusable';

describe('EvaluationTypesService', () => {
  let service: EvaluationTypesService;
  let repository: EvaluationTypesRepository;

  const mockRepository = {
    create: jest.fn(),
    update: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    delete: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EvaluationTypesService,
        {
          provide: EvaluationTypesRepository,
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<EvaluationTypesService>(EvaluationTypesService);
    repository = module.get<EvaluationTypesRepository>(
      EvaluationTypesRepository,
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create an Evaluation Types', async () => {
    const dto: EvaluationTypeDto = {
      name: EvaluationTypeEnum.AUTO,
      weight: 100,
    };
    const user: User = { id: 1, organizationId: 1 } as User;
    const expectedResult = { id: 1, ...dto };
    mockRepository.create.mockResolvedValue(expectedResult);
    const result = await service.create(dto, user);
    expect(result).toEqual(expectedResult);
    expect(repository.create).toHaveBeenCalledWith(dto, user);
  });

  it('should find all Evaluation Types', async () => {
    const user: User = { id: 1, organizationId: 1 } as User;
    const queryParams: QueryParams = {};
    const expectedResult = { data: [], total: 0 };
    mockRepository.findAll.mockResolvedValue(expectedResult);
    const result = await service.findAll(user, queryParams);
    expect(result).toEqual(expectedResult);
    expect(repository.findAll).toHaveBeenCalledWith(user, queryParams);
  });

  it('should find one Evaluation Type by ID', async () => {
    const where: Prisma.EvaluationTypeWhereUniqueInput = { id: 1 };
    const user: User = { id: 1, organizationId: 1 } as User;
    const expectedResult = {
      id: 1,
      name: EvaluationTypeEnum.AUTO,
      weight: 100,
    };
    mockRepository.findOne.mockResolvedValue(expectedResult);
    const result = await service.findOne(where, user);
    expect(result).toEqual(expectedResult);
    expect(repository.findOne).toHaveBeenCalledWith(where, user);
  });

  it('should update an Evaluation Type By ID', async () => {
    const where: Prisma.EvaluationTypeWhereUniqueInput = { id: 1 };
    const user: User = { id: 1, organizationId: 1 } as User;
    const dto: EvaluationTypeDto = {
      name: EvaluationTypeEnum.LEADER,
      weight: 100,
    };
    const expectedResult = { id: 1, ...dto };
    mockRepository.update.mockResolvedValue(expectedResult);
    const result = await service.update(where, dto, user);
    expect(result).toEqual(expectedResult);
    expect(repository.update).toHaveBeenCalledWith(where, dto, user);
  });

  it('should delete an Evaluation Type By ID', async () => {
    const where: Prisma.EvaluationTypeWhereUniqueInput = { id: 1 };
    const user: User = { id: 1, organizationId: 1 } as User;
    mockRepository.delete.mockResolvedValue(undefined);
    const result = await service.delete(where, user);
    expect(result).toEqual(undefined);
  });
});
