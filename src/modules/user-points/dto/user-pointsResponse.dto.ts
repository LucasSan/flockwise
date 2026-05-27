import { ApiProperty } from '@nestjs/swagger';

export class UserPointsOwnerDto {
  @ApiProperty({ type: Number }) readonly id: number;
  @ApiProperty({ type: String }) readonly name: string;
  @ApiProperty({ type: String }) readonly email: string;
}

export class UserPointsResponseDto {
  @ApiProperty({ type: Number }) readonly id: number;
  @ApiProperty({ type: Number }) readonly balance: number;
  @ApiProperty({ type: String }) readonly updatedAt: string;
  @ApiProperty({ type: UserPointsOwnerDto }) readonly user: UserPointsOwnerDto;
}

export class MyPointsResponseDto {
  @ApiProperty({ type: Number }) readonly balance: number;
}
