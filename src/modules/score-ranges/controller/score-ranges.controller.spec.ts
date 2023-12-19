import { Test, TestingModule } from '@nestjs/testing';
import { ScoreRangesController } from './score-ranges.controller';
import { ScoreRangesService } from '../services/score-ranges.service';

describe('ScoreRangesController', () => {
  let controller: ScoreRangesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ScoreRangesController],
      providers: [ScoreRangesService],
    }).compile();

    controller = module.get<ScoreRangesController>(ScoreRangesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
