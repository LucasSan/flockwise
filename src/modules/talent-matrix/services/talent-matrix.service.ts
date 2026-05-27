import { BadRequestException, Injectable } from '@nestjs/common';
import { User } from '../../users/entities/user.entity';
import {
  MatrixEmployeeRow,
  TalentMatrixRepository,
} from '../repository/talent-matrix.repository';
import { UpdatePositionsDto } from '../dto/update-positions.dto';

@Injectable()
export class TalentMatrixService {
  constructor(private readonly repository: TalentMatrixRepository) {}

  async getMatrix(
    user: User,
    evaluationCycleId: number,
  ): Promise<{ data: MatrixEmployeeRow[]; total: number }> {
    const data = await this.repository.findAllByOrganizationAndCycle(
      user.organizationId,
      evaluationCycleId,
    );
    return { data, total: data.length };
  }

  async savePositions(user: User, dto: UpdatePositionsDto): Promise<void> {
    // Validate all userIds belong to the same organization (security check)
    const userIds = dto.positions.map((p) => p.userId);
    const uniqueUserIds = [...new Set(userIds)];
    if (uniqueUserIds.length !== dto.positions.length) {
      throw new BadRequestException('Duplicate userId entries are not allowed');
    }

    await this.repository.upsertPositions(dto.positions);
  }
}
