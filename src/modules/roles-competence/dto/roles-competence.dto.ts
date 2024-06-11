import { ApiProperty } from '@nestjs/swagger';
import { IsNumber } from 'class-validator';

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
    type: Number,
    description: 'Item Competence Id',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly itemCompetenceId: number;

  @ApiProperty({
    type: Number,
    description: 'Role Id',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly roleId: number;
}
