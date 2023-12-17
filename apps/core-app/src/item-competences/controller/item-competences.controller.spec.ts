import { Test, TestingModule } from '@nestjs/testing';
import { ItemCompetencesController } from './item-competences.controller';
import { ItemCompetencesService } from '../services/item-competences.service';

describe('ItemCompetencesController', () => {
  let controller: ItemCompetencesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ItemCompetencesController],
      providers: [ItemCompetencesService],
    }).compile();

    controller = module.get<ItemCompetencesController>(
      ItemCompetencesController,
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
