import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsString } from 'class-validator';

export class CompetenceTypesResponseDto {
  @ApiProperty({
    type: Number,
    description: 'Competence Type Id',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly id: number;

  @ApiProperty({
    type: String,
    description: 'Competence Type Name',
    nullable: false,
    required: true,
  })
  @IsString()
  readonly name: string;
}
