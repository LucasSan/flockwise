import { Type } from 'class-transformer';
import { IsArray, IsInt, Max, Min, ValidateNested } from 'class-validator';

export class PositionItemDto {
  @IsInt()
  userId: number;

  @IsInt()
  evaluationCycleId: number;

  @IsInt()
  @Min(1)
  @Max(3)
  performanceLevel: number;

  @IsInt()
  @Min(1)
  @Max(3)
  potentialLevel: number;
}

export class UpdatePositionsDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PositionItemDto)
  positions: PositionItemDto[];
}
