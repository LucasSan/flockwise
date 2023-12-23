import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsString } from 'class-validator';

export class DepartmentResponseDto {
  @ApiProperty({
    type: Number,
    description: 'Department Id',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly id: number;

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
