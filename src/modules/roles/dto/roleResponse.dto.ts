import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsString } from 'class-validator';

export class RoleResponseDto {
  @ApiProperty({
    type: String,
    description: 'Role Id',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly id: number;

  @ApiProperty({
    type: String,
    description: 'Role Name',
    nullable: false,
    required: true,
  })
  @IsString()
  readonly name: string;
}
