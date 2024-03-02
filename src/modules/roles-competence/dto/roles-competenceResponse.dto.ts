import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsString } from 'class-validator';

export class RolesCompetenceResponseDto {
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
    description: 'Competences Name',
    nullable: false,
    required: true,
  })
  @IsString()
  readonly competenceName: string;

  @ApiProperty({
    type: String,
    description: 'Role Name',
    nullable: false,
    required: true,
  })
  @IsString()
  readonly roleName: string;
}
