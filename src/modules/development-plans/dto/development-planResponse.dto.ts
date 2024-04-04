import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsDate, IsNumber, IsString } from 'class-validator';

export class DevelopmentPlanResponseDto {
  @ApiProperty({
    type: Number,
    description: 'Individual Development Plan Id',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly id: number;

  @ApiProperty({
    type: Number,
    description: 'IDP Description',
    nullable: false,
    required: true,
  })
  @IsString()
  readonly description: string;

  @ApiProperty({
    type: Date,
    description: 'IDP Start Date',
    nullable: false,
    required: true,
  })
  @IsDate()
  @Type(() => Date)
  readonly startDate: Date;

  @ApiProperty({
    type: Date,
    description: 'IDP End Date',
    nullable: false,
    required: true,
  })
  @IsDate()
  @Type(() => Date)
  readonly endDate: Date;

  @ApiProperty({
    type: Number,
    description: 'IDP Progress',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly progress: number;
}
