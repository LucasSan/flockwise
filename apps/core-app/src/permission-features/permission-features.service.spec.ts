import { Test, TestingModule } from '@nestjs/testing';
import { PermissionFeaturesService } from './permission-features.service';

describe('PermissionFeaturesService', () => {
  let service: PermissionFeaturesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PermissionFeaturesService],
    }).compile();

    service = module.get<PermissionFeaturesService>(PermissionFeaturesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
