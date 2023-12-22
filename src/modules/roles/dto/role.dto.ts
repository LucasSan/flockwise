import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsString } from 'class-validator';

export class RoleDto {
  @ApiProperty({
    type: String,
    description: 'Role Name',
    nullable: false,
    required: true,
  })
  @IsString()
  readonly name: string;

  @ApiProperty({
    type: String,
    description: 'Department Id',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly departmentId: number;
}
