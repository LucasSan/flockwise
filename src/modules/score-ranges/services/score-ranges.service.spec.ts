import { Test, TestingModule } from '@nestjs/testing';
import { ScoreRangesService } from './score-ranges.service';

describe('ScoreRangesService', () => {
  let service: ScoreRangesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ScoreRangesService],
    }).compile();

    service = module.get<ScoreRangesService>(ScoreRangesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
