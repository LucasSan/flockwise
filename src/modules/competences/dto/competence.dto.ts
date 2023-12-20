import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsString } from 'class-validator';

export class CompetenceDto {
  @ApiProperty({
    type: String,
    description: 'Name of the competence',
    nullable: false,
    required: true,
  })
  @IsString()
  readonly name: string;

  @ApiProperty({
    type: Number,
    description: 'Id of the role',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly roleId: number;
}
