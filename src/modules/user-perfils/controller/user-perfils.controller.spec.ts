import { Test, TestingModule } from '@nestjs/testing';
import { UserPerfilsController } from './user-perfils.controller';
import { UserPerfilsService } from '../services/user-perfils.service';

describe('UserPerfilsController', () => {
  let controller: UserPerfilsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UserPerfilsController],
      providers: [UserPerfilsService],
    }).compile();

    controller = module.get<UserPerfilsController>(UserPerfilsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
