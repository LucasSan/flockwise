import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsNumber } from 'class-validator';

export class RolesCompetenceResponseDto {
  @ApiProperty({
    type: Number,
    description: 'Role Id',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly roleId: number;

  @ApiProperty({
    type: Array<{ id: number; name: string }>,
    description: 'Competences List',
    nullable: false,
    required: true,
  })
  @IsArray()
  readonly competences: Array<{ id: number; name: string }>;
}
