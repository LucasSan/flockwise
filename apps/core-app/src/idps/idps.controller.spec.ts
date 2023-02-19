import { Test, TestingModule } from '@nestjs/testing';
import { IdpsController } from './idps.controller';
import { IdpsService } from './idps.service';

describe('IdpsController', () => {
  let controller: IdpsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [IdpsController],
      providers: [IdpsService],
    }).compile();

    controller = module.get<IdpsController>(IdpsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
