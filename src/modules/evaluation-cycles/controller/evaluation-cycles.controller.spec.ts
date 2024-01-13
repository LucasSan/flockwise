import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import {
  mockCreateServiceEvaluationCycle,
  mockFindAllServiceEvaluationCycles,
  mockFindOneServiceEvaluationCycle,
} from '../mocks/evaluation-cycles.service.mock';
import { EvaluationCyclesController } from './evaluation-cycles.controller';
import { EvaluationCyclesService } from '../services/evaluation-cycles.service';
import { EvaluationCycleDto } from '../dto/evaluation-cycle.dto';
import { mockCurrentUser } from '@modules/users/mocks/users.service.mock';
import { User } from '@modules/users/entities/user.entity';
import { Pagination } from '@common/helpers/pagination';

describe('EvaluationCycleController', () => {
  let controller: EvaluationCyclesController;
  let service: EvaluationCyclesService;
  const currentUser: User = mockCurrentUser();

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EvaluationCyclesController],
      providers: [
        {
          provide: EvaluationCyclesService,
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

    controller = module.get<EvaluationCyclesController>(
      EvaluationCyclesController,
    );
    service = module.get<EvaluationCyclesService>(EvaluationCyclesService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should create a evaluation cycle', async () => {
    const evaluationCycleDto: EvaluationCycleDto = {
      name: 'Evaluation Cycle',
      description: 'Description',
      cycleStartAt: new Date(),
      cycleEndAt: new Date(),
    };
    const evaluationCycleResponseDto = mockCreateServiceEvaluationCycle();
    const evaluationCycleResponseFindOne = mockFindOneServiceEvaluationCycle();
    jest.spyOn(service, 'create').mockResolvedValue(evaluationCycleResponseDto);
    jest
      .spyOn(service, 'findOne')
      .mockResolvedValue(evaluationCycleResponseFindOne);

    expect(await controller.create(evaluationCycleDto, currentUser)).toEqual(
      evaluationCycleResponseFindOne,
    );
    expect(service.create).toHaveBeenCalledTimes(1);
  });

  it('should find all evaluation cycles', async () => {
    const evaluationCycles = mockFindAllServiceEvaluationCycles();
    jest.spyOn(service, 'findAll').mockResolvedValue(evaluationCycles);
    const pagination = new Pagination(0, 10);
    expect(await controller.findAll(pagination, currentUser)).toEqual(
      evaluationCycles,
    );
    expect(service.findAll).toHaveBeenCalled();
  });

  it('should find one evaluation cycle', async () => {
    const evaluationCycle = mockFindOneServiceEvaluationCycle();
    const id = 1;
    jest.spyOn(service, 'findOne').mockResolvedValue(evaluationCycle);

    expect(await controller.findOne(id, currentUser)).toEqual(evaluationCycle);
    expect(service.findOne).toHaveBeenCalledTimes(1);
  });

  it('should throw an error when a evaluation cycle is not found', async () => {
    const id = 1;
    jest.spyOn(service, 'findOne').mockImplementation(() => {
      throw new NotFoundException();
    });

    try {
      await controller.findOne(id, currentUser);
    } catch (e) {
      expect(e).toBeInstanceOf(NotFoundException);
    }
    expect(service.findOne).toHaveBeenCalledTimes(1);
  });

  it('should update a evaluation cycle', async () => {
    const evaluationCycleDto: EvaluationCycleDto = {
      name: 'Evaluation Cycle',
      description: 'Description',
      cycleStartAt: new Date(),
      cycleEndAt: new Date(),
    };
    const evaluationCycleResponseDto = mockCreateServiceEvaluationCycle();
    const evaluationCycleResponseFindOne = mockFindOneServiceEvaluationCycle();
    const id = 1;
    jest.spyOn(service, 'update').mockResolvedValue(evaluationCycleResponseDto);
    jest
      .spyOn(service, 'findOne')
      .mockResolvedValue(evaluationCycleResponseFindOne);

    expect(
      await controller.update(id, evaluationCycleDto, currentUser),
    ).toEqual(evaluationCycleResponseFindOne);
    expect(service.update).toHaveBeenCalledTimes(1);
  });

  it('should delete a evaluation cycle', async () => {
    const id = 1;
    jest.spyOn(service, 'delete').mockResolvedValue();

    await controller.delete(id);
    expect(service.delete).toHaveBeenCalledTimes(1);
  });
});
