import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsDate,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class DevelopmentPlanDto {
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
    description: 'Competence Id',
    nullable: true,
    required: false,
  })
  @IsNumber()
  @IsOptional()
  readonly competenceId?: number;

  @ApiProperty({
    type: Number,
    description: 'IDP Description',
    nullable: false,
    required: true,
  })
  @IsString()
  @MaxLength(191)
  @MinLength(3)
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
