import { Injectable } from '@nestjs/common';
import { User } from '@modules/users/entities/user.entity';
import { AdjustPointsDto } from '../dto/user-points.dto';
import { UserPointsResponseDto, MyPointsResponseDto } from '../dto/user-pointsResponse.dto';
import { UserPointsRepository } from '../repository/user-points.repository';
import { PaginatedServiceResponse } from '@common/interfaces/reusable';

@Injectable()
export class UserPointsService {
  constructor(private readonly repository: UserPointsRepository) {}

  async getMyBalance(user: User): Promise<MyPointsResponseDto> {
    return this.repository.findMyBalance(user);
  }

  async findAll(user: User): Promise<PaginatedServiceResponse<UserPointsResponseDto>> {
    return this.repository.findAll(user);
  }

  async adjust(targetUserId: number, dto: AdjustPointsDto, user: User): Promise<UserPointsResponseDto> {
    await this.repository.adjust(targetUserId, dto.amount, user);
    const updated = await this.repository.findAll(user);
    return updated.data.find((r) => r.user.id === targetUserId) ?? { id: 0, balance: 0, updatedAt: '', user: { id: targetUserId, name: '', email: '' } };
  }
}
