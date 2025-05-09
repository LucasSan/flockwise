import { Test, TestingModule } from '@nestjs/testing';
import { EvaluationCyclesRepository } from '../repository/evaluation-cycle.repository';
import { EvaluationCyclesService } from './evaluation-cycles.service';
import { EvaluationCycleDto } from '../dto/evaluation-cycle.dto';
import { User } from '@modules/users/entities/user.entity';
import { QueryParams } from '@common/interfaces/reusable';
import { Prisma } from '@prisma/client';

describe('EvaluationCyclesService', () => {
  let service: EvaluationCyclesService;
  let repository: EvaluationCyclesRepository;

  const mockRepository = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    delete: jest.fn(),
    update: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EvaluationCyclesService,
        {
          provide: EvaluationCyclesRepository,
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<EvaluationCyclesService>(EvaluationCyclesService);
    repository = module.get<EvaluationCyclesRepository>(
      EvaluationCyclesRepository,
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create an Evaluation Cycle', async () => {
    const dto: EvaluationCycleDto = {
      name: 'Test Evaluation Cycle',
      description: 'Test Evaluation Cycle Description',
      scoreRangeName: 'Test Evaluation Cycle Score Range',
      cycleEndAt: new Date(),
      cycleStartAt: new Date(),
    };
    const user: User = { id: 1, organizationId: 1 } as User;
    const expectedResult = { id: 1, ...dto };
    mockRepository.create.mockResolvedValue(expectedResult);
    const result = await service.create(dto, user);
    expect(result).toEqual(expectedResult);
    expect(repository.create).toHaveBeenCalledWith(dto, user);
  });

  it('should find all Evaluation Cycles', async () => {
    const user: User = { id: 1, organizationId: 1 } as User;
    const queryParams: QueryParams = {};
    const expectedResult = { data: [], total: 0 };
    mockRepository.findAll.mockResolvedValue(expectedResult);
    const result = await service.findAll({}, user, queryParams);
    expect(result).toEqual(expectedResult);
    expect(repository.findAll).toHaveBeenCalledWith(user, queryParams);
  });

  it('should find one Evaluation Cycle by ID', async () => {
    const where: Prisma.EvaluationCycleWhereUniqueInput = { id: 1 };
    const user: User = { id: 1, organizationId: 1 } as User;
    const expectedResult = {
      id: 1,
      name: 'Test Evaluation Cycle',
      description: 'Test Evaluation Cycle Description',
      scoreRangeName: 'Test Evaluation Cycle Score Range',
      cycleEndAt: new Date(),
      cycleStartAt: new Date(),
    };
    mockRepository.findOne.mockResolvedValue(expectedResult);
    const result = await service.findOne(where, user);
    expect(result).toEqual(expectedResult);
    expect(repository.findOne).toHaveBeenCalledWith(where, user);
  });

  it('should update an Evaluation Cycle by ID', async () => {
    const where: Prisma.EvaluationCycleWhereUniqueInput = { id: 1 };
    const dto: EvaluationCycleDto = {
      name: 'New Evaluation Cycle',
      description: 'New Evaluation Cycle Description',
      scoreRangeName: 'New Evaluation Cycle Score Range',
      cycleEndAt: new Date(),
      cycleStartAt: new Date(),
    };
    const expectedResult = { id: 1, ...dto };
    mockRepository.update.mockResolvedValue(expectedResult);
    const result = await service.update(where, dto);
    expect(result).toEqual(expectedResult);
    expect(repository.update).toHaveBeenCalledWith(where, dto);
  });

  it('should delete an Evaluation Cycle by ID', async () => {
    const where: Prisma.EvaluationCycleWhereUniqueInput = { id: 1 };
    mockRepository.delete.mockResolvedValue(undefined);
    const result = await service.delete(where);
    expect(result).toEqual(undefined);
    expect(repository.delete).toHaveBeenCalledWith(where);
  });
});
