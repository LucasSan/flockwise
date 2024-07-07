import { ApiProperty } from '@nestjs/swagger';
import {
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CompetenceDto {
  @ApiProperty({
    type: String,
    description: 'Competence Name',
    nullable: false,
    required: true,
  })
  @IsString()
  @MaxLength(60)
  @MinLength(3)
  readonly name: string;

  @ApiProperty({
    type: Number,
    description: 'Competence Type Id',
    nullable: true,
    required: false,
  })
  @IsOptional()
  @IsNumber()
  readonly competenceTypeId?: number;
}
