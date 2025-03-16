import { Test, TestingModule } from '@nestjs/testing';
import { UserLeaderRepository } from '../repository/user-leader.repository';
import { UserLeaderService } from './user-leader.service';
import { UserLeaderDto } from '../dto/user-leader.dto';
import { Prisma } from '@prisma/client';

describe('UserLeaderService', () => {
  let service: UserLeaderService;
  let repository: UserLeaderRepository;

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
        UserLeaderService,
        {
          provide: UserLeaderRepository,
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<UserLeaderService>(UserLeaderService);
    repository = module.get<UserLeaderRepository>(UserLeaderRepository);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create an User Leader', async () => {
    const dto: UserLeaderDto = {
      userId: 1,
      leaderId: 1,
      evaluationCycleId: 1,
    };
    const expectedResult = { id: 1, ...dto };
    mockRepository.create.mockResolvedValue(expectedResult);
    const result = await service.create(dto);
    expect(result).toEqual(expectedResult);
    expect(repository.create).toHaveBeenCalledWith(dto);
  });

  it('should find all User Leaders', async () => {
    const where: Prisma.UserLeaderWhereInput = {};
    const expectedResult = { data: [], total: 0 };
    mockRepository.findAll.mockResolvedValue(expectedResult);
    const result = await service.findAll(where);
    expect(result).toEqual(expectedResult);
    expect(repository.findAll).toHaveBeenCalledWith(where);
  });

  it('should find one User Leader by ID', async () => {
    const where: Prisma.UserLeaderWhereUniqueInput = { id: 1 };
    const expectedResult = {
      id: 1,
      userId: 1,
      leaderId: 1,
      evaluationCycleId: 1,
    };
    mockRepository.findOne.mockResolvedValue(expectedResult);
    const result = await service.findOne(where);
    expect(result).toEqual(expectedResult);
    expect(repository.findOne).toHaveBeenCalledWith(where);
  });

  it('should update User Leader by ID', async () => {
    const where: Prisma.UserLeaderWhereUniqueInput = { id: 1 };
    const dto: UserLeaderDto = { userId: 2, leaderId: 2, evaluationCycleId: 2 };
    const expectedResult = { id: 1, ...dto };
    mockRepository.update.mockResolvedValue(expectedResult);
    const result = await service.update(where, dto);
    expect(result).toEqual(expectedResult);
    expect(repository.update).toHaveBeenCalledWith(where, dto);
  });

  it('should delete User Leader by ID', async () => {
    const where: Prisma.UserLeaderWhereUniqueInput = { id: 1 };
    mockRepository.delete.mockResolvedValue(undefined);
    const result = await service.delete(where);
    expect(result).toBe(undefined);
    expect(repository.delete).toHaveBeenCalledWith(where);
  });
});
