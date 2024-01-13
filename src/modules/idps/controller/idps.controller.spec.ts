import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { IdpsController } from './idps.controller';
import { IdpService } from '../services/idps.service';
import { IdpDto } from '../dto/idp.dto';
import {
  mockFindAllUserIdps,
  mockFindOneUserIdp,
} from '../mocks/idps.repository.mock';
import { Pagination } from '@common/helpers/pagination';

describe('IdpsController', () => {
  let controller: IdpsController;
  let service: IdpService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [IdpsController],
      providers: [
        {
          provide: IdpService,
          useValue: {
            create: jest.fn(),
            findAll: jest.fn(),
            findOne: jest.fn(),
            update: jest.fn(),
            delete: jest.fn(),
          },
        },
      ],
    }).compile();

    controller = module.get<IdpsController>(IdpsController);
    service = module.get<IdpService>(IdpService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should create a user individual development plan', async () => {
    const idpDto: IdpDto = {
      userId: 1,
      evaluationCycleId: 1,
      competenceId: 1,
      itemCompetenceId: 1,
      description: 'Description',
      startDate: new Date(),
      endDate: new Date(),
      progress: 1,
      statusId: 1,
    };
    const userIdpResponseDto = mockFindOneUserIdp();
    const userIdpResponseFindOne = mockFindOneUserIdp();
    jest.spyOn(service, 'create').mockResolvedValue(userIdpResponseDto);
    jest.spyOn(service, 'findOne').mockResolvedValue(userIdpResponseFindOne);

    expect(await controller.create(idpDto)).toEqual(userIdpResponseFindOne);
    expect(service.create).toHaveBeenCalledTimes(1);
  });

  it('should find all user individual development plans', async () => {
    const userIdp = mockFindAllUserIdps();
    jest
      .spyOn(service, 'findAll')
      .mockResolvedValue({ data: userIdp, total: 1 });
    const pagination = new Pagination(0, 10);
    expect(await controller.findAll(pagination)).toEqual({
      data: userIdp,
      total: 1,
    });
    expect(service.findAll).toHaveBeenCalled();
  });

  it('should find one user individual development plan', async () => {
    const userIdp = mockFindOneUserIdp();
    const id = 1;
    jest.spyOn(service, 'findOne').mockResolvedValue(userIdp);

    expect(await controller.findOne(id)).toEqual(userIdp);
    expect(service.findOne).toHaveBeenCalledTimes(1);
  });

  it('should throw an error when a user individual development plan is not found', async () => {
    const id = 1;
    jest.spyOn(service, 'findOne').mockImplementation(() => {
      throw new NotFoundException();
    });

    try {
      await controller.findOne(id);
    } catch (e) {
      expect(e).toBeInstanceOf(NotFoundException);
    }
    expect(service.findOne).toHaveBeenCalledTimes(1);
  });

  it('should update a user individual development plan', async () => {
    const idpDto: IdpDto = {
      userId: 1,
      evaluationCycleId: 1,
      competenceId: 1,
      itemCompetenceId: 1,
      description: 'Description',
      startDate: new Date(),
      endDate: new Date(),
      progress: 1,
      statusId: 1,
    };
    const userIdpResponseDto = mockFindOneUserIdp();
    const userIdpResponseFindOne = mockFindOneUserIdp();
    const id = 1;
    jest.spyOn(service, 'update').mockResolvedValue(userIdpResponseDto);
    jest.spyOn(service, 'findOne').mockResolvedValue(userIdpResponseFindOne);

    expect(await controller.update(id, idpDto)).toEqual(userIdpResponseFindOne);
    expect(service.update).toHaveBeenCalledTimes(1);
  });

  it('should delete a user individual development plan', async () => {
    const id = 1;
    jest.spyOn(service, 'delete').mockResolvedValue();

    await controller.delete(id);
    expect(service.delete).toHaveBeenCalledTimes(1);
  });
});
