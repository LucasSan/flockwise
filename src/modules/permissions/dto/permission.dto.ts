import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class PermissionDto {
  @ApiProperty({
    type: String,
    description: 'Permission Name',
    nullable: false,
    required: true,
  })
  @IsString()
  readonly name: string;
}
