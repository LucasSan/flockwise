import { ApiProperty } from '@nestjs/swagger';
import { IsNumber } from 'class-validator';

export class CreatePerfilPermissionDto {
  @ApiProperty({
    type: String,
    description: 'Perfil Id',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly perfilId: number;

  @ApiProperty({
    type: String,
    description: 'Permission Feature Id',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly permissionFeatureId: number;
}
