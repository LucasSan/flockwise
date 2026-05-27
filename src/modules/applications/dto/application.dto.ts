import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsInt, IsOptional, IsString, MaxLength } from 'class-validator';
import { ApplicationStatusEnum } from '@prisma/client';

export class ApplicationDto {
  @ApiProperty({ type: Number, description: 'Candidate ID' })
  @IsInt()
  readonly candidateId: number;

  @ApiProperty({ type: Number, description: 'Initial hiring stage ID' })
  @IsInt()
  readonly currentStageId: number;

  @ApiProperty({ type: Number, description: 'Recruiter user ID' })
  @IsInt()
  readonly recruiterId: number;

  @ApiPropertyOptional({ type: String, description: 'Comma-separated tags' })
  @IsString()
  @IsOptional()
  @MaxLength(500)
  readonly tags?: string;

  @ApiPropertyOptional({ enum: ApplicationStatusEnum })
  @IsEnum(ApplicationStatusEnum)
  @IsOptional()
  readonly status?: ApplicationStatusEnum;
}

export class MoveStageDto {
  @ApiProperty({ type: Number, description: 'Target stage ID' })
  @IsInt()
  readonly currentStageId: number;
}
