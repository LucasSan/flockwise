import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional } from 'class-validator';

export class UserPairDto {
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
    description: 'Pair Id',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly pairId: number;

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
