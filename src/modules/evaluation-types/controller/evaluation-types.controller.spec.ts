import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { mockCurrentUser } from '@modules/users/mocks/users.service.mock';
import { User } from '@modules/users/entities/user.entity';
import { EvaluationTypesController } from './evaluation-types.controller';
import { EvaluationTypesService } from '../services/evaluation-types.service';
import { EvaluationTypeDto } from '../dto/evaluation-type.dto';
import { EvaluationTypeEnum } from '@prisma/client';
import {
  mockFindAllEvaluationTypes,
  mockFindOneEvaluationType,
} from '../mocks/evaluation-types.repository.mock';
import { Pagination } from '@common/helpers/pagination';

describe('EvaluationTypesController', () => {
  let controller: EvaluationTypesController;
  let service: EvaluationTypesService;
  const currentUser: User = mockCurrentUser();

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EvaluationTypesController],
      providers: [
        {
          provide: EvaluationTypesService,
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

    controller = module.get<EvaluationTypesController>(
      EvaluationTypesController,
    );
    service = module.get<EvaluationTypesService>(EvaluationTypesService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should create a evaluation type', async () => {
    const evaluationTypeDto: EvaluationTypeDto = {
      name: EvaluationTypeEnum.AUTO,
      weight: 1,
    };
    const evaluationTypeResponseDto = mockFindOneEvaluationType();
    const evaluationTypeResponseFindOne = mockFindOneEvaluationType();
    jest.spyOn(service, 'create').mockResolvedValue(evaluationTypeResponseDto);
    jest
      .spyOn(service, 'findOne')
      .mockResolvedValue(evaluationTypeResponseFindOne);

    expect(await controller.create(evaluationTypeDto, currentUser)).toEqual(
      evaluationTypeResponseFindOne,
    );
    expect(service.create).toHaveBeenCalledTimes(1);
  });

  it('should find all evaluation types', async () => {
    const evaluationTypes = mockFindAllEvaluationTypes();
    jest
      .spyOn(service, 'findAll')
      .mockResolvedValue({ data: evaluationTypes, total: 1 });
    const pagination = new Pagination(0, 10);
    expect(await controller.findAll(pagination, currentUser)).toEqual({
      data: evaluationTypes,
      total: 1,
    });
    expect(service.findAll).toHaveBeenCalled();
  });

  it('should find one evaluation type', async () => {
    const evaluationType = mockFindOneEvaluationType();
    const id = 1;
    jest.spyOn(service, 'findOne').mockResolvedValue(evaluationType);

    expect(await controller.findOne(id, currentUser)).toEqual(evaluationType);
    expect(service.findOne).toHaveBeenCalledTimes(1);
  });

  it('should throw an error when a evaluation type is not found', async () => {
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

  it('should update a evaluation type', async () => {
    const evaluationTypeDto: EvaluationTypeDto = {
      name: EvaluationTypeEnum.AUTO,
      weight: 1,
    };
    const evaluationTypeResponseDto = mockFindOneEvaluationType();
    const evaluationTypeResponseFindOne = mockFindOneEvaluationType();
    const id = 1;
    jest.spyOn(service, 'update').mockResolvedValue(evaluationTypeResponseDto);
    jest
      .spyOn(service, 'findOne')
      .mockResolvedValue(evaluationTypeResponseFindOne);

    expect(await controller.update(id, evaluationTypeDto, currentUser)).toEqual(
      evaluationTypeResponseFindOne,
    );
    expect(service.update).toHaveBeenCalledTimes(1);
  });

  it('should delete a evaluation type', async () => {
    const id = 1;
    jest.spyOn(service, 'delete').mockResolvedValue();

    await controller.delete(id, currentUser);
    expect(service.delete).toHaveBeenCalledTimes(1);
  });
});
