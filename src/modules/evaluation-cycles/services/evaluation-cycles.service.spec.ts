import { Test, TestingModule } from '@nestjs/testing';
import { EvaluationCyclesService } from './evaluation-cycles.service';
import { Prisma } from '@prisma/client';
import {
  mockCreateServiceEvaluationCycle,
  mockFindAllServiceEvaluationCycles,
  mockFindOneServiceEvaluationCycle,
} from '../mocks/evaluation-cycles.service.mock';
import { mockCurrentUser } from '@modules/users/mocks/users.service.mock';
import { User } from '@modules/users/entities/user.entity';
import { EvaluationCyclesRepository } from '../repository/evaluation-cycle.repository';
import { EvaluationCycleDto } from '../dto/evaluation-cycle.dto';

describe('EvaluationCyclesService', () => {
  let service: EvaluationCyclesService;
  let repo: EvaluationCyclesRepository;
  const currentUser: User = mockCurrentUser();

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EvaluationCyclesService,
        {
          provide: EvaluationCyclesRepository,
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

    service = module.get<EvaluationCyclesService>(EvaluationCyclesService);
    repo = module.get<EvaluationCyclesRepository>(EvaluationCyclesRepository);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a evaluation cycles', async () => {
    const evaluationCycleDto: EvaluationCycleDto = {
      name: 'Evaluation Cycle',
      description: 'Description',
      cycleStartAt: new Date(),
      cycleEndAt: new Date(),
    };
    const evaluationCycle = mockCreateServiceEvaluationCycle();
    jest.spyOn(repo, 'create').mockResolvedValue(evaluationCycle);

    expect(await service.create(evaluationCycleDto, currentUser)).toEqual(
      evaluationCycle,
    );
    expect(repo.create).toHaveBeenCalledTimes(1);
  });

  it('should find all evaluation cycles', async () => {
    const evaluationCycles = mockFindAllServiceEvaluationCycles();
    jest.spyOn(repo, 'findAll').mockResolvedValue(evaluationCycles);

    expect(await service.findAll(currentUser)).toEqual(evaluationCycles);
    expect(repo.findAll).toHaveBeenCalledTimes(1);
  });

  it('should find one evaluation cycle', async () => {
    const evaluationCycle = mockFindOneServiceEvaluationCycle();
    const where: Prisma.EvaluationCycleWhereUniqueInput = { id: 1 };
    jest.spyOn(repo, 'findOne').mockResolvedValue(evaluationCycle);

    expect(await service.findOne(where, currentUser)).toEqual(evaluationCycle);
    expect(repo.findOne).toHaveBeenCalledTimes(1);
  });

  it('should update a evaluation cycle', async () => {
    const evaluationCycleDto: EvaluationCycleDto = {
      name: 'Evaluation Cycle',
      description: 'Description',
      cycleStartAt: new Date(),
      cycleEndAt: new Date(),
    };
    const evaluationCycle = mockCreateServiceEvaluationCycle();
    const where: Prisma.EvaluationCycleWhereUniqueInput = { id: 1 };
    jest.spyOn(repo, 'update').mockResolvedValue(evaluationCycle);

    expect(await service.update(where, evaluationCycleDto)).toEqual(
      evaluationCycle,
    );
    expect(repo.update).toHaveBeenCalledTimes(1);
  });

  it('should delete a evaluation cycle', async () => {
    const where: Prisma.EvaluationCycleWhereUniqueInput = {
      id: 1,
    };
    jest.spyOn(repo, 'delete').mockResolvedValue();

    await service.delete(where);
    expect(repo.delete).toHaveBeenCalledTimes(1);
  });
});
