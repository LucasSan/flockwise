import { Test, TestingModule } from '@nestjs/testing';
import { ScoreRangesRepository } from '../repository/score-ranges.repository';
import { ScoreRangesService } from './score-ranges.service';
import { Prisma } from '@prisma/client';
import { QueryParams } from '@common/interfaces/reusable';
import { GroupScoreRangeDto, ScoreRangeDto } from '../dto/score-range.dto';
import { User } from '@modules/users/entities/user.entity';

describe('ScoreRangesService', () => {
  let service: ScoreRangesService;
  let repository: ScoreRangesRepository;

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
        ScoreRangesService,
        {
          provide: ScoreRangesRepository,
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<ScoreRangesService>(ScoreRangesService);
    repository = module.get<ScoreRangesRepository>(ScoreRangesRepository);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a score ranges', async () => {
    const dto: GroupScoreRangeDto = {
      name: 'Test',
      scores: [{ name: 'Test', score: 1 }],
    };
    const user: User = { id: 1, organizationId: 1 } as User;
    mockRepository.create.mockResolvedValue(undefined);
    const result = await service.create(dto, user);
    expect(result).toEqual(undefined);
    expect(repository.create).toHaveBeenCalledWith(
      { name: 'Test', scoreName: 'Test', score: 1 },
      user,
    );
  });

  it('should find all score rangess', async () => {
    const where: Prisma.ScoreRangeWhereInput = {};
    const queryParams: QueryParams = {};
    const user: User = { id: 1, organizationId: 1 } as User;
    const expectedResult = { data: [], total: 0 };
    mockRepository.findAll.mockResolvedValue(expectedResult);
    const result = await service.findAll(where, user, queryParams);
    expect(result).toEqual(expectedResult);
    expect(repository.findAll).toHaveBeenCalledWith(where, user, queryParams);
  });

  it('should find one score ranges by ID', async () => {
    const where: Prisma.ScoreRangeWhereUniqueInput = { id: 1 };
    const expectedResult = {
      id: 1,
      name: 'Test',
      scores: [{ name: 'Test', score: 1 }],
    };
    mockRepository.findOne.mockResolvedValue(expectedResult);
    const result = await service.findOne(where);
    expect(result).toEqual(expectedResult);
    expect(repository.findOne).toHaveBeenCalledWith(where);
  });

  it('should update a score ranges by ID', async () => {
    const where: Prisma.ScoreRangeWhereUniqueInput = { id: 1 };
    const dto: GroupScoreRangeDto = {
      name: 'Test',
      scores: [{ name: 'Test', score: 1 }],
    };
    const expectedResult = { id: 1, ...dto };
    mockRepository.update.mockResolvedValue(expectedResult);
    const result = await service.update(where, dto);
    expect(result).toEqual(expectedResult);
    expect(repository.update).toHaveBeenCalledWith(where, dto);
  });

  it('should delete a score ranges by ID', async () => {
    const where: Prisma.ScoreRangeWhereUniqueInput = { id: 1 };
    mockRepository.delete.mockResolvedValue(undefined);
    const result = await service.delete(where);
    expect(result).toEqual(undefined);
    expect(repository.delete).toHaveBeenCalledWith(where);
  });
});
