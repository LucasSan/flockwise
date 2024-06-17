import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsNumber } from 'class-validator';

export class RolesCompetenceDto {
  @ApiProperty({
    type: Number,
    description: 'Competence Id',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly competenceId: number;

  @ApiProperty({
    type: Array,
    description: 'Item Competence Id',
    nullable: false,
    required: true,
    isArray: true,
  })
  @IsArray()
  readonly itemCompetenceId: Array<number>;

  @ApiProperty({
    type: Number,
    description: 'Role Id',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly roleId: number;
}
