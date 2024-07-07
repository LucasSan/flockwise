import { ApiProperty } from '@nestjs/swagger';
import { IsString, MaxLength, MinLength } from 'class-validator';

export class DepartmentDto {
  @ApiProperty({
    type: String,
    description: 'Department name',
    nullable: false,
    required: true,
  })
  @IsString()
  @MaxLength(60)
  @MinLength(3)
  readonly name: string;

  @ApiProperty({
    type: String,
    description: 'Department level',
    nullable: false,
    required: true,
  })
  @IsString()
  @MaxLength(60)
  @MinLength(1)
  readonly level: string;
}
