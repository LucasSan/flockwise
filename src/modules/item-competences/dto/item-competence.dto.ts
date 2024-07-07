import { ApiProperty } from '@nestjs/swagger';
import {
  IsArray,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class ItemCompetenceDto {
  @ApiProperty({
    type: String,
    description: 'Item Competence Name',
    nullable: false,
    required: true,
  })
  @IsString()
  @MaxLength(250)
  @MinLength(3)
  readonly name: string;

  @ApiProperty({
    type: Number,
    description: 'Competence Id',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly competenceId: number;

  @ApiProperty({
    type: Number,
    description: 'Auto Weight',
    nullable: true,
    required: false,
  })
  @IsNumber()
  @IsOptional()
  readonly autoWeight?: number;

  @ApiProperty({
    type: Number,
    description: 'Leader Weight',
    nullable: true,
    required: false,
  })
  @IsNumber()
  @IsOptional()
  readonly leaderWeight?: number;

  @ApiProperty({
    type: Number,
    description: 'Pairs Weight',
    nullable: true,
    required: false,
  })
  @IsNumber()
  @IsOptional()
  readonly pairsWeight?: number;

  @ApiProperty({
    type: Array,
    description: 'Roles Ids',
    nullable: false,
    required: true,
  })
  @IsArray()
  readonly rolesId?: Array<number>;

  @ApiProperty({
    type: Number,
    description: 'Final Weight',
    nullable: false,
    required: true,
  })
  @IsNumber()
  finalWeight: number;
}
