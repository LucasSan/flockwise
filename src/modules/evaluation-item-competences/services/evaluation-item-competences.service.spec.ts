import { Test, TestingModule } from '@nestjs/testing';
import { Prisma } from '@prisma/client';
import { mockCurrentUser } from '@modules/users/mocks/users.service.mock';
import { User } from '@modules/users/entities/user.entity';
import { EvaluationItemCompetencesService } from './evaluation-item-competences.service';
import { EvaluationItemCompetencesRepository } from '../repository/evaluation-item-competences.repository';
import { EvaluationItemCompetenceDto } from '../dto/evaluation-item-competence.dto';
import {
  mockFindAll,
  mockFindOne,
} from '../mocks/evaluation-item-competences.service.mock';
import { mockFindOneEvaluation } from '../../evaluations/mocks/evaluation.repository.mock';
import { EvaluationsRepository } from '@modules/evaluations/repository/evaluations.repository';
import { EvaluationTypesRepository } from '@modules/evaluation-types/repository/evaluation-type.repository';
import { ScoreService } from '@modules/score/score.service';
import { mockFindOneEvaluationType } from '@modules/evaluation-types/mocks/evaluation-types.repository.mock';

describe('EvaluationItemCompetencesService', () => {
  let service: EvaluationItemCompetencesService;
  let repo: EvaluationItemCompetencesRepository;
  let repoEvaluations: EvaluationsRepository;
  let repoEvaluationType: EvaluationTypesRepository;
  const currentUser: User = mockCurrentUser();

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EvaluationItemCompetencesService,
        {
          provide: EvaluationItemCompetencesRepository,
          useValue: {
            createMany: jest.fn(),
            findAll: jest.fn(),
            findOne: jest.fn(),
            update: jest.fn(),
            delete: jest.fn(),
          },
        },
        {
          provide: EvaluationsRepository,
          useValue: {
            create: jest.fn(),
            findAll: jest.fn(),
            findOne: jest.fn(),
            update: jest.fn(),
            delete: jest.fn(),
          },
        },
        {
          provide: EvaluationTypesRepository,
          useValue: {
            create: jest.fn(),
            findAll: jest.fn(),
            findOne: jest.fn(),
            update: jest.fn(),
            delete: jest.fn(),
          },
        },
        {
          provide: ScoreService,
          useValue: {
            generatePartialScore: jest.fn(),
            generatePartialTotalScore: jest.fn(),
            sumTotals: jest.fn(),
            generateFinalScorePerEvaluationType: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<EvaluationItemCompetencesService>(
      EvaluationItemCompetencesService,
    );
    repo = module.get<EvaluationItemCompetencesRepository>(
      EvaluationItemCompetencesRepository,
    );
    repoEvaluations = module.get<EvaluationsRepository>(EvaluationsRepository);
    repoEvaluationType = module.get<EvaluationTypesRepository>(
      EvaluationTypesRepository,
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a evaluation item competencess', async () => {
    const evaluationItemCompetenceDto: Array<EvaluationItemCompetenceDto> = [
      {
        evaluationId: 1,
        itemCompetenceId: 1,
        scoreRangeId: 1,
      },
    ];
    jest.spyOn(repo, 'createMany').mockResolvedValue({ count: 1 });

    expect(await service.createMany(evaluationItemCompetenceDto)).toEqual({
      count: 1,
    });
    expect(repo.createMany).toHaveBeenCalledTimes(1);
  });

  it('should find all evaluation item competencess', async () => {
    const evaluationItemCompetences = mockFindAll();
    const where: Prisma.EvaluationItemCompetencesWhereUniqueInput = { id: 1 };
    jest.spyOn(repo, 'findAll').mockResolvedValue(evaluationItemCompetences);

    expect(await service.findAll(where)).toEqual(evaluationItemCompetences);
    expect(repo.findAll).toHaveBeenCalledTimes(1);
  });

  it('should find one evaluation item competences', async () => {
    const evaluationItemCompetence = mockFindOne();
    const where: Prisma.EvaluationItemCompetencesWhereUniqueInput = { id: 1 };
    jest.spyOn(repo, 'findOne').mockResolvedValue(evaluationItemCompetence);

    expect(await service.findOne(where)).toEqual(evaluationItemCompetence);
    expect(repo.findOne).toHaveBeenCalledTimes(1);
  });

  it('should update a evaluation item competences', async () => {
    const evaluationItemCompetenceDto: EvaluationItemCompetenceDto = {
      evaluationId: 1,
      itemCompetenceId: 1,
      scoreRangeId: 1,
    };
    const where: Prisma.EvaluationItemCompetencesWhereUniqueInput = { id: 1 };
    const evaluationItemCompetence = mockFindOne();
    const evaluation = mockFindOneEvaluation();
    const evaluationType = mockFindOneEvaluationType();

    jest.spyOn(repo, 'findOne').mockResolvedValue(evaluationItemCompetence);
    jest.spyOn(repoEvaluations, 'findOne').mockResolvedValue(evaluation);
    jest.spyOn(repoEvaluationType, 'findOne').mockResolvedValue(evaluationType);
    jest.spyOn(repo, 'update').mockResolvedValue({ count: 1 });

    expect(
      await service.update(where, evaluationItemCompetenceDto, currentUser),
    ).toEqual({ count: 1 });
    expect(repo.update).toHaveBeenCalledTimes(1);
  });

  it('should delete a evaluation item competences', async () => {
    const where: Prisma.EvaluationItemCompetencesWhereUniqueInput = {
      id: 1,
    };
    jest.spyOn(repo, 'delete').mockResolvedValue();

    await service.delete(where);
    expect(repo.delete).toHaveBeenCalledTimes(1);
  });
});
