import { Test, TestingModule } from '@nestjs/testing';
import { UserPerfilsService } from './user-perfils.service';

describe('UserPerfilsService', () => {
  let service: UserPerfilsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UserPerfilsService],
    }).compile();

    service = module.get<UserPerfilsService>(UserPerfilsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
