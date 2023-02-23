import { Test, TestingModule } from '@nestjs/testing';
import { PerfilPermissionsService } from './perfil-permissions.service';

describe('PerfilPermissionsService', () => {
  let service: PerfilPermissionsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PerfilPermissionsService],
    }).compile();

    service = module.get<PerfilPermissionsService>(PerfilPermissionsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
