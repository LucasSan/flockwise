import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class DepartmentDto {
  @ApiProperty({
    type: String,
    description: 'Department name',
    nullable: false,
    required: true,
  })
  @IsString()
  readonly name: string;

  @ApiProperty({
    type: String,
    description: 'Department level',
    nullable: false,
    required: true,
  })
  @IsString()
  readonly level: string;
}
