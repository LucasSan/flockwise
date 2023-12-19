import { Test, TestingModule } from '@nestjs/testing';
import { EvaluationItemCompetencesService } from './evaluation-item-competences.service';

describe('EvaluationItemCompetencesService', () => {
  let service: EvaluationItemCompetencesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EvaluationItemCompetencesService],
    }).compile();

    service = module.get<EvaluationItemCompetencesService>(
      EvaluationItemCompetencesService,
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
