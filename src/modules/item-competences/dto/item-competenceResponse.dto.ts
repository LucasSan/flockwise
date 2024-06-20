import { BasicResponseDto } from '@modules/competences/dto/competenceReponse.dto';
import { ScoreRangeDto } from '@modules/score-ranges/dto/score-range.dto';
import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsNumber, IsOptional, IsString } from 'class-validator';

export class ItemCompetenceResponseDto {
  @ApiProperty({
    type: Number,
    description: 'Item Competence Id',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly id: number;

  @ApiProperty({
    type: String,
    description: 'Item Competence Name',
    nullable: false,
    required: true,
  })
  @IsString()
  readonly name: string;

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
    type: Number,
    description: 'Partial Score',
    nullable: true,
    required: false,
  })
  @IsNumber()
  @IsOptional()
  public partialScore?: number;

  @ApiProperty({
    type: ScoreRangeDto,
    description: 'Score Range',
    nullable: true,
    required: false,
  })
  @IsOptional()
  public score?: ScoreRangeDto;
}

export class ItemCompetenceWithCompotencesResponseDto {
  @ApiProperty({
    type: Number,
    description: 'Item Competence Id',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly id: number;

  @ApiProperty({
    type: String,
    description: 'Item Competence Name',
    nullable: false,
    required: true,
  })
  @IsString()
  readonly name: string;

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
    type: Number,
    description: 'Partial Score',
    nullable: true,
    required: false,
  })
  @IsNumber()
  @IsOptional()
  public partialScore?: number;

  @ApiProperty({
    type: ScoreRangeDto,
    description: 'Score Range',
    nullable: true,
    required: false,
  })
  @IsOptional()
  public score?: ScoreRangeDto;

  @ApiProperty({
    type: BasicResponseDto,
    description: 'Competence',
    required: true,
    nullable: false,
  })
  readonly competence: BasicResponseDto;

  @ApiProperty({
    type: Array,
    description: 'Roles',
    required: true,
    nullable: false,
  })
  @IsArray()
  readonly roles: Array<BasicResponseDto>;
}
