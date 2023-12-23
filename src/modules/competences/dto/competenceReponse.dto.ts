import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsObject, IsString } from 'class-validator';
import { RoleResponseDto } from '@modules/roles/dto/roleResponse.dto';
import { ItemCompetenceResponseDto } from '@modules/item-competences/dto/item-competenceResponse.dto';
import { Type } from 'class-transformer';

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
    type: RoleResponseDto,
    description: 'Role Data',
    nullable: false,
    required: true,
  })
  @IsObject({
    message: 'Role must be an object',
  })
  readonly roles: RoleResponseDto;

  @ApiProperty({
    type: [ItemCompetenceResponseDto],
    description: 'Item Competences',
    nullable: false,
    required: true,
  })
  @Type(() => ItemCompetenceResponseDto)
  readonly itemCompetences: Array<ItemCompetenceResponseDto>;
}
