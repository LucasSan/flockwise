import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class CompetenceTypesDto {
  @ApiProperty({
    type: String,
    description: 'Competence Type Name',
    nullable: false,
    required: true,
  })
  @IsString()
  readonly name: string;
}
