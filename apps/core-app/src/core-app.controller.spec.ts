import { Test, TestingModule } from '@nestjs/testing';
import { CoreAppController } from './core-app.controller';
import { CoreAppService } from './core-app.service';

describe('CoreAppController', () => {
  let coreAppController: CoreAppController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [CoreAppController],
      providers: [CoreAppService],
    }).compile();

    coreAppController = app.get<CoreAppController>(CoreAppController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(coreAppController.getHello()).toBe('Hello World!');
    });
  });
});
