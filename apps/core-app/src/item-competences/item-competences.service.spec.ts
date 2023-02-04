import { Test, TestingModule } from '@nestjs/testing';
import { ItemCompetencesService } from './item-competences.service';

describe('ItemCompetencesService', () => {
  let service: ItemCompetencesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ItemCompetencesService],
    }).compile();

    service = module.get<ItemCompetencesService>(ItemCompetencesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
