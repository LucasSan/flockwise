import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsString } from 'class-validator';

export class CreatePerfilPermissionDto {
  @ApiProperty({
    type: String,
    description: 'Perfil name',
    nullable: false,
    required: true,
  })
  @IsString()
  readonly name: string;

  @ApiProperty({
    type: Array,
    description: 'Permissions',
    nullable: false,
    required: true,
    isArray: true,
  })
  @IsArray()
  readonly permission: Array<string>;
}
