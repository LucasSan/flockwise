import { ApiProperty } from '@nestjs/swagger';

export class HiringStageResponseDto {
  @ApiProperty({ type: Number })
  readonly id: number;

  @ApiProperty({ type: String })
  readonly name: string;

  @ApiProperty({ type: Number })
  readonly order: number;

  @ApiProperty({ type: String })
  readonly color: string;

  @ApiProperty({ type: Boolean })
  readonly isActive: boolean;
}
