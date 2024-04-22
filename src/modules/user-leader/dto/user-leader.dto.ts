import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional } from 'class-validator';

export class UserLeaderDto {
  @ApiProperty({
    type: Number,
    description: 'User Id',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly userId: number;

  @ApiProperty({
    type: Number,
    description: 'Leader Id',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly leaderId: number;

  @ApiProperty({
    type: Number,
    description: 'Evaluation Cycle Id',
    nullable: true,
    required: false,
  })
  @IsOptional()
  @IsNumber()
  readonly evaluationCycleId?: number;
}
