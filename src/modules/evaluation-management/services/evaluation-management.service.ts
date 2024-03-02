import { Injectable } from '@nestjs/common';
import { User } from '../../users/entities/user.entity';
import { QueryParams } from '@common/interfaces/reusable';
import { EvaluationManagementRepository } from '../repository/evaluation-management.repository';
import { formatEvaluationManagement } from './mapper';

@Injectable()
export class EvaluationManagementService {
  constructor(
    private readonly evaluationManagementRepository: EvaluationManagementRepository,
  ) {}
  async findAll(user: User, queryParams?: QueryParams) {
    const result = await this.evaluationManagementRepository.findAll(
      user,
      queryParams,
    );

    return {
      data: result.data.map(formatEvaluationManagement),
      total: result.total,
    };
  }
}
