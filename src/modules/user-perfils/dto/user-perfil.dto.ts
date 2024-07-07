import { ApiProperty } from '@nestjs/swagger';
import { IsString, MaxLength, MinLength } from 'class-validator';

export class UserPerfilDto {
  @ApiProperty({
    type: String,
    description: 'User perfil name',
    nullable: false,
    required: true,
  })
  @IsString()
  @MaxLength(191)
  @MinLength(3)
  readonly name: string;
}
