import { ApiProperty } from '@nestjs/swagger';
import { IsString, MaxLength, MinLength } from 'class-validator';

export class CompetenceTypesDto {
  @ApiProperty({
    type: String,
    description: 'Competence Type Name',
    nullable: false,
    required: true,
  })
  @IsString()
  @MaxLength(60)
  @MinLength(3)
  readonly name: string;
}
