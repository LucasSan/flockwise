import { Test, TestingModule } from '@nestjs/testing';
import { CompetencesController } from './competences.controller';
import { CompetencesService } from '../services/competences.service';
import { CompetenceDto } from '../dto/competence.dto';
import { NotFoundException } from '@nestjs/common';
import {
  mockCreateServiceCompetence,
  mockFindAllServiceCompetences,
  mockFindOneServiceCompetence,
} from '../mocks/competences.service.mock';
import { Pagination } from '@common/helpers/pagination';

describe('CompetencesController', () => {
  let controller: CompetencesController;
  let service: CompetencesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CompetencesController],
      providers: [
        {
          provide: CompetencesService,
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

    controller = module.get<CompetencesController>(CompetencesController);
    service = module.get<CompetencesService>(CompetencesService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should create a competence', async () => {
    const competenceDto: CompetenceDto = {
      name: 'Team Work',
      roleId: 1,
    };
    const competenceResponseDto = mockCreateServiceCompetence();
    const competenceResponseFindOne = mockFindOneServiceCompetence();
    jest.spyOn(service, 'create').mockResolvedValue(competenceResponseDto);
    jest.spyOn(service, 'findOne').mockResolvedValue(competenceResponseFindOne);

    expect(await controller.create(competenceDto)).toEqual(
      competenceResponseFindOne,
    );
    expect(service.create).toHaveBeenCalledTimes(1);
  });

  it('should find all competences', async () => {
    const competences = mockFindAllServiceCompetences();
    jest.spyOn(service, 'findAll').mockResolvedValue(competences);

    const pagination = new Pagination(0, 10);
    pagination.setTotal(1);
    expect(await controller.findAll(pagination)).toEqual(competences);
    expect(service.findAll).toHaveBeenCalled();
  });

  it('should find one competence', async () => {
    const competence = mockFindOneServiceCompetence();
    const id = 1;
    jest.spyOn(service, 'findOne').mockResolvedValue(competence);

    expect(await controller.findOne(id)).toEqual(competence);
    expect(service.findOne).toHaveBeenCalledTimes(1);
  });

  it('should throw an error when a competence is not found', async () => {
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

  it('should update a competence', async () => {
    const competenceDto: CompetenceDto = {
      name: 'Team Work 2',
      roleId: 1,
    };
    const competenceResponseDto = mockCreateServiceCompetence();
    const competenceResponseFindOne = mockFindOneServiceCompetence();
    const id = 1;
    jest.spyOn(service, 'update').mockResolvedValue(competenceResponseDto);
    jest.spyOn(service, 'findOne').mockResolvedValue(competenceResponseFindOne);

    expect(await controller.update(id, competenceDto)).toEqual(
      competenceResponseFindOne,
    );
    expect(service.update).toHaveBeenCalledTimes(1);
  });

  it('should delete a competence', async () => {
    const id = 1;
    jest.spyOn(service, 'delete').mockResolvedValue();

    await controller.delete(id);
    expect(service.delete).toHaveBeenCalledTimes(1);
  });
});
