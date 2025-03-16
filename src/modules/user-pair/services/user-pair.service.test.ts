import { Test, TestingModule } from '@nestjs/testing';
import { UserPairRepository } from '../repository/user-pair.repository';
import { UserPairService } from './user-pair.service';
import { UserPairDto } from '../dto/user-pair.dto';
import { Prisma } from '@prisma/client';

describe('UserPairService', () => {
  let service: UserPairService;
  let repository: UserPairRepository;

  const mockRepository = {
    findAll: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn(),
    delete: jest.fn(),
    update: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UserPairService,
        {
          provide: UserPairRepository,
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<UserPairService>(UserPairService);
    repository = module.get<UserPairRepository>(UserPairRepository);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create User Pair', async () => {
    const dto: UserPairDto = { userId: 1, pairId: 1, evaluationCycleId: 1 };
    const expectedResult = {
      id: 1,
      userId: 1,
      pairId: 1,
      evaluationCycleId: 1,
    };
    mockRepository.create.mockResolvedValue(expectedResult);
    const result = await service.create(dto);
    expect(result).toEqual(expectedResult);
    expect(repository.create).toHaveBeenCalledWith(dto);
  });

  it('should find all User Pair', async () => {
    const where: Prisma.UserPairsWhereInput = {};
    const expectedResult = { data: [], total: 0 };
    mockRepository.findAll.mockResolvedValue(expectedResult);

    const result = await service.findAll(where);
    expect(result).toEqual(expectedResult);
    expect(repository.findAll).toHaveBeenCalledWith(where);
  });

  it('should find one User Pair by ID', async () => {
    const where: Prisma.UserPairsWhereUniqueInput = { id: 1 };
    const expectedResult = {
      id: 1,
      userId: 1,
      pairId: 1,
      evaluationCycleId: 1,
    };
    mockRepository.findOne.mockResolvedValue(expectedResult);

    const result = await service.findOne(where);
    expect(result).toEqual(expectedResult);
    expect(repository.findOne).toHaveBeenCalledWith(where);
  });

  it('should update User Pair by ID', async () => {
    const where: Prisma.UserPairsWhereUniqueInput = { id: 1 };
    const dto: UserPairDto = { userId: 1, pairId: 2, evaluationCycleId: 2 };
    const expectedResult = {
      id: 1,
      userId: 1,
      pairId: 2,
      evaluationCycleId: 2,
    };
    mockRepository.update.mockResolvedValue(expectedResult);
    const result = await service.update(where, dto);
    expect(result).toEqual(expectedResult);
    expect(repository.update).toHaveBeenLastCalledWith(where, dto);
  });

  it('should delete User Pair by ID', async () => {
    const where: Prisma.UserPairsWhereUniqueInput = { id: 1 };
    mockRepository.delete.mockResolvedValue(undefined);
    const result = await service.delete(where);
    expect(result).toBe(undefined);
    expect(repository.delete).toHaveBeenCalledWith(where);
  });
});
