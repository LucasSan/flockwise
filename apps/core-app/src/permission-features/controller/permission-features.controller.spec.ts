import { Test, TestingModule } from '@nestjs/testing';
import { PermissionFeaturesController } from './permission-features.controller';
import { PermissionFeaturesService } from '../services/permission-features.service';

describe('PermissionFeaturesController', () => {
  let controller: PermissionFeaturesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PermissionFeaturesController],
      providers: [PermissionFeaturesService],
    }).compile();

    controller = module.get<PermissionFeaturesController>(
      PermissionFeaturesController,
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
