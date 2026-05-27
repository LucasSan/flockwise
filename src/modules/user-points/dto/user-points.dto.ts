import { ApiProperty } from '@nestjs/swagger';
import { IsInt } from 'class-validator';

export class AdjustPointsDto {
  @ApiProperty({
    type: Number,
    description: 'Points to add (positive) or deduct (negative). Balance cannot go below 0.',
  })
  @IsInt()
  readonly amount: number;
}
