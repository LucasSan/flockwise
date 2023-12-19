import { Test, TestingModule } from '@nestjs/testing';
import { EvaluationItemCompetencesController } from './evaluation-item-competences.controller';
import { EvaluationItemCompetencesService } from '../services/evaluation-item-competences.service';

describe('EvaluationItemCompetencesController', () => {
  let controller: EvaluationItemCompetencesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EvaluationItemCompetencesController],
      providers: [EvaluationItemCompetencesService],
    }).compile();

    controller = module.get<EvaluationItemCompetencesController>(
      EvaluationItemCompetencesController,
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
