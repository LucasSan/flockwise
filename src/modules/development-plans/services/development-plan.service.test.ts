import { Test, TestingModule } from '@nestjs/testing';
import { DevelopmentPlanRepository } from '../repository/development-plan.repository';
import { DevelopmentPlanService } from './development-plan.service';
import { DevelopmentPlanDto } from '../dto/development-plan.dto';
import { User } from '@modules/users/entities/user.entity';
import { Prisma } from '@prisma/client';
import { QueryParams } from '@common/interfaces/reusable';

describe('DevelopmentPlanService', () => {
  let service: DevelopmentPlanService;
  let repository: DevelopmentPlanRepository;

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
        DevelopmentPlanService,
        {
          provide: DevelopmentPlanRepository,
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<DevelopmentPlanService>(DevelopmentPlanService);
    repository = module.get<DevelopmentPlanRepository>(
      DevelopmentPlanRepository,
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a Development Plan', async () => {
    const dto: DevelopmentPlanDto = {
      userId: 1,
      description: 'Test Description',
      endDate: new Date(),
      startDate: new Date(),
      competenceId: 1,
      progress: 1,
    };
    const user: User = { id: 1, organizationId: 1 } as User;
    const expectedResult = { id: 1, ...dto };
    mockRepository.create.mockResolvedValue(expectedResult);
    const result = await service.create(dto, user);
    expect(result).toEqual(expectedResult);
    expect(repository.create).toHaveBeenCalledWith(dto, user);
  });

  it('should find all Development Plan', async () => {
    const where: Prisma.UserIDPWhereInput = {};
    const queryParams: QueryParams = {};
    const expectedResult = { data: [], total: 0 };
    mockRepository.findAll.mockResolvedValue(expectedResult);
    const result = await service.findAll(where, queryParams);
    expect(result).toEqual(expectedResult);
    expect(repository.findAll).toHaveBeenCalledWith(where, queryParams);
  });

  it('should find one Development Plan by ID', async () => {
    const where: Prisma.UserIDPWhereUniqueInput = { id: 1 };
    const expectedResult = {
      id: 1,
      userId: 1,
      description: 'Test Description',
      endDate: new Date(),
      startDate: new Date(),
      competenceId: 1,
      progress: 1,
    };
    mockRepository.findOne.mockResolvedValue(expectedResult);
    const result = await service.findOne(where);
    expect(result).toEqual(expectedResult);
    expect(repository.findOne).toHaveBeenCalledWith(where);
  });

  it('should update Development Plan by ID', async () => {
    const where: Prisma.UserIDPWhereUniqueInput = { id: 1 };
    const dto: DevelopmentPlanDto = {
      userId: 1,
      description: 'Test Description 2',
      endDate: new Date(),
      startDate: new Date(),
      competenceId: 2,
      progress: 2,
    };
    const expectedResult = { id: 1, ...dto };
    mockRepository.update.mockResolvedValue(expectedResult);
    const result = await service.update(where, dto);
    expect(result).toEqual(expectedResult);
    expect(repository.update).toHaveBeenCalledWith(where, dto);
  });

  it('should delete Development Plan by ID', async () => {
    const where: Prisma.UserIDPWhereUniqueInput = { id: 1 };
    mockRepository.delete.mockResolvedValue(undefined);
    const result = await service.delete(where);
    expect(result).toEqual(undefined);
    expect(repository.delete).toHaveBeenCalledWith(where);
  });
});
