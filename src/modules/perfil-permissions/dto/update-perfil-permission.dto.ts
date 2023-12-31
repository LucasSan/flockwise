import { PartialType } from '@nestjs/mapped-types';
import { CreatePerfilPermissionDto } from './create-perfil-permission.dto';
import { IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdatePerfilPermissionDto extends PartialType(
  CreatePerfilPermissionDto,
) {
  @ApiProperty({
    type: String,
    description: 'Perfil name',
    nullable: false,
    required: true,
  })
  @IsString()
  readonly name: string;

  readonly permission: string[];
}
