import { Test, TestingModule } from '@nestjs/testing';
import { IdpsService } from './idps.service';

describe('IdpsService', () => {
  let service: IdpsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [IdpsService],
    }).compile();

    service = module.get<IdpsService>(IdpsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
