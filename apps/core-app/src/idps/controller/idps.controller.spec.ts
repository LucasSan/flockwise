import { Test, TestingModule } from '@nestjs/testing';
import { IdpsController } from './idps.controller';
import { IdpService } from '../services/idps.service';

describe('IdpsController', () => {
  let controller: IdpsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [IdpsController],
      providers: [IdpService],
    }).compile();

    controller = module.get<IdpsController>(IdpsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
