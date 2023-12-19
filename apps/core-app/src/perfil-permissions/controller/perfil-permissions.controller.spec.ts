import { Test, TestingModule } from '@nestjs/testing';
import { PerfilPermissionsController } from './perfil-permissions.controller';
import { PerfilPermissionsService } from '../services/perfil-permissions.service';

describe('PerfilPermissionsController', () => {
  let controller: PerfilPermissionsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PerfilPermissionsController],
      providers: [PerfilPermissionsService],
    }).compile();

    controller = module.get<PerfilPermissionsController>(
      PerfilPermissionsController,
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
