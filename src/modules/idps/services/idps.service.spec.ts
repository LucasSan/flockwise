import { Test, TestingModule } from '@nestjs/testing';
import { Prisma } from '@prisma/client';
import { IdpService } from './idps.service';
import { IdpRepository } from '../repository/idps.repository';
import { IdpDto } from '../dto/idp.dto';
import {
  mockFindAllUserIdps,
  mockFindOneUserIdp,
} from '../mocks/idps.repository.mock';

describe('IdpService', () => {
  let service: IdpService;
  let repo: IdpRepository;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        IdpService,
        {
          provide: IdpRepository,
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

    service = module.get<IdpService>(IdpService);
    repo = module.get<IdpRepository>(IdpRepository);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a user individual plans', async () => {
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
    const userIdp = mockFindOneUserIdp();
    jest.spyOn(repo, 'create').mockResolvedValue(userIdp);

    expect(await service.create(idpDto)).toEqual(userIdp);
    expect(repo.create).toHaveBeenCalledTimes(1);
  });

  it('should find all user individual plans', async () => {
    const userIdps = mockFindAllUserIdps();
    jest.spyOn(repo, 'findAll').mockResolvedValue({ data: userIdps, total: 1 });
    const where: Prisma.UserIDPWhereInput = { userId: 1 };
    expect(await service.findAll(where)).toEqual({ data: userIdps, total: 1 });
    expect(repo.findAll).toHaveBeenCalledTimes(1);
  });

  it('should find one user individual plan', async () => {
    const userIdp = mockFindOneUserIdp();
    const where: Prisma.UserIDPWhereUniqueInput = { id: 1 };
    jest.spyOn(repo, 'findOne').mockResolvedValue(userIdp);

    expect(await service.findOne(where)).toEqual(userIdp);
    expect(repo.findOne).toHaveBeenCalledTimes(1);
  });

  it('should update a user individual plan', async () => {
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
    const userIdp = mockFindOneUserIdp();
    const where: Prisma.UserIDPWhereUniqueInput = { id: 1 };
    jest.spyOn(repo, 'update').mockResolvedValue(userIdp);

    expect(await service.update(where, idpDto)).toEqual(userIdp);
    expect(repo.update).toHaveBeenCalledTimes(1);
  });

  it('should delete a user individual plan', async () => {
    const where: Prisma.UserIDPWhereUniqueInput = {
      id: 1,
    };
    jest.spyOn(repo, 'delete').mockResolvedValue();

    await service.delete(where);
    expect(repo.delete).toHaveBeenCalledTimes(1);
  });
});
