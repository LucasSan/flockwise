import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { EvaluationItemCompetencesController } from './evaluation-item-competences.controller';
import { EvaluationItemCompetencesService } from '../services/evaluation-item-competences.service';
import {
  mockFindAll,
  mockFindOne,
} from '../mocks/evaluation-item-competences.service.mock';

describe('EvaluationItemCompetencesController', () => {
  let controller: EvaluationItemCompetencesController;
  let service: EvaluationItemCompetencesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EvaluationItemCompetencesController],
      providers: [
        {
          provide: EvaluationItemCompetencesService,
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

    controller = module.get<EvaluationItemCompetencesController>(
      EvaluationItemCompetencesController,
    );
    service = module.get<EvaluationItemCompetencesService>(
      EvaluationItemCompetencesService,
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should find all evaluation item competences', async () => {
    const evaluationItemCompetences = mockFindAll();
    jest.spyOn(service, 'findAll').mockResolvedValue(evaluationItemCompetences);

    expect(await controller.findAll()).toEqual(evaluationItemCompetences);
    expect(service.findAll).toHaveBeenCalled();
  });

  it('should find one evaluation item competence', async () => {
    const evaluationItemCompetence = mockFindOne();
    const id = 1;
    jest.spyOn(service, 'findOne').mockResolvedValue(evaluationItemCompetence);

    expect(await controller.findOne(id)).toEqual(evaluationItemCompetence);
    expect(service.findOne).toHaveBeenCalledTimes(1);
  });

  it('should throw an error when a evaluation item competence is not found', async () => {
    const id = 1;
    jest.spyOn(service, 'findOne').mockImplementation(() => {
      throw new NotFoundException();
    });

    try {
      await controller.findOne(id);
    } catch (e) {
      expect(e).toBeInstanceOf(NotFoundException);
    }
    expect(service.findOne).toHaveBeenCalledTimes(1);
  });

  it('should delete a evaluation item competence', async () => {
    const id = 1;
    jest.spyOn(service, 'delete').mockResolvedValue();

    await controller.delete(id);
    expect(service.delete).toHaveBeenCalledTimes(1);
  });
});
