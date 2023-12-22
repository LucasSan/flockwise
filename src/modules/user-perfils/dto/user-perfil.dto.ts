import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class UserPerfilDto {
  @ApiProperty({
    type: String,
    description: 'User perfil name',
    nullable: false,
    required: true,
  })
  @IsString()
  readonly name: string;
}
