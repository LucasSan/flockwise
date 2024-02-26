import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsNumber, IsString } from 'class-validator';
import { RoleResponseDto } from '@modules/roles/dto/roleResponse.dto';
import { ItemCompetenceResponseDto } from '@modules/item-competences/dto/item-competenceResponse.dto';
import { Type } from 'class-transformer';
import { CompetenceTypesResponseDto } from '@modules/competence-types/dto/competence-typesResponse.dto';

export class BasicResponseDto {
  @ApiProperty({
    type: Number,
    description: 'Id',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly id: number;

  @ApiProperty({
    type: String,
    description: 'Name',
    nullable: false,
    required: true,
  })
  @IsString()
  readonly name: string;
}

export class CompetenceResponseDto {
  @ApiProperty({
    type: Number,
    description: 'Competence Id',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly id: number;

  @ApiProperty({
    type: String,
    description: 'Competence Name',
    nullable: false,
    required: true,
  })
  @IsString()
  readonly name: string;

  @ApiProperty({
    type: Array<RoleResponseDto>,
    description: 'Role Data',
    nullable: false,
    required: true,
    isArray: true,
  })
  @IsArray()
  @Type(() => RoleResponseDto)
  readonly roles: Array<RoleResponseDto>;

  @ApiProperty({
    type: [ItemCompetenceResponseDto],
    description: 'Item Competences',
    nullable: false,
    required: true,
  })
  @Type(() => ItemCompetenceResponseDto)
  readonly itemCompetences: Array<ItemCompetenceResponseDto>;

  @ApiProperty({
    type: CompetenceTypesResponseDto,
    description: 'Competence Type',
    nullable: true,
    required: false,
  })
  readonly competenceType?: CompetenceTypesResponseDto;
}
