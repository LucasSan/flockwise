import { Test, TestingModule } from '@nestjs/testing';
import { CompetencesService } from './competences.service';
import { CompetencesRepository } from '../repository/competences.repository';
import { CompetenceDto } from '../dto/competence.dto';
import { Prisma } from '@prisma/client';
import {
  mockCreateServiceCompetence,
  mockFindAllServiceCompetences,
  mockFindOneServiceCompetence,
} from '../mocks/competences.service.mock';

describe('CompetencesService', () => {
  let service: CompetencesService;
  let repo: CompetencesRepository;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CompetencesService,
        {
          provide: CompetencesRepository,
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

    service = module.get<CompetencesService>(CompetencesService);
    repo = module.get<CompetencesRepository>(CompetencesRepository);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a competence', async () => {
    const competenceDto: CompetenceDto = {
      name: 'Team Work',
      roleId: 1,
    };
    const competence = mockCreateServiceCompetence();
    jest.spyOn(repo, 'create').mockResolvedValue(competence);

    expect(await service.create(competenceDto)).toEqual(competence);
    expect(repo.create).toHaveBeenCalledWith(competenceDto);
  });

  it('should find all competences', async () => {
    const competences = mockFindAllServiceCompetences();
    jest.spyOn(repo, 'findAll').mockResolvedValue(competences);

    expect(await service.findAll({})).toEqual(competences);
    expect(repo.findAll).toHaveBeenCalledWith({}, undefined);
  });

  it('should find one competence', async () => {
    const competence = mockFindOneServiceCompetence();
    const where: Prisma.CompetencesWhereUniqueInput = { id: 1 };
    jest.spyOn(repo, 'findOne').mockResolvedValue(competence);

    expect(await service.findOne(where)).toEqual(competence);
    expect(repo.findOne).toHaveBeenCalledWith(where);
  });

  it('should update a competence', async () => {
    const competenceDto: CompetenceDto = {
      name: 'Team Work 2',
      roleId: 1,
    };
    const competence = mockCreateServiceCompetence();
    const where: Prisma.CompetencesWhereUniqueInput = { id: 1 };
    jest.spyOn(repo, 'update').mockResolvedValue(competence);

    expect(await service.update(where, competenceDto)).toEqual(competence);
    expect(repo.update).toHaveBeenCalledWith(where, competenceDto);
  });

  it('should delete a competence', async () => {
    const where: Prisma.CompetencesWhereUniqueInput = {
      id: 1,
    };
    jest.spyOn(repo, 'delete').mockResolvedValue();

    await service.delete(where);
    expect(repo.delete).toHaveBeenCalledWith(where);
  });
});
