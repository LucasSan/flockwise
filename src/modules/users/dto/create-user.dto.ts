import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({
    type: String,
    description: 'User Name',
    nullable: false,
    required: true,
  })
  @IsString()
  readonly name: string;

  @ApiProperty({
    type: String,
    description: 'User Email',
    nullable: false,
    required: true,
  })
  @IsEmail()
  readonly email: string;

  @ApiProperty({
    type: String,
    description: 'User Password',
    nullable: false,
    required: true,
  })
  @IsString()
  readonly password: string;

  @ApiProperty({
    type: String,
    description: 'User Image',
    nullable: false,
    required: true,
  })
  @IsString()
  @IsOptional()
  readonly image?: string;

  @ApiProperty({
    type: Number,
    description: 'Organization Id',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly organizationId: number;

  @ApiProperty({
    type: Number,
    description: 'Department Id',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly departmentId: number;

  @ApiProperty({
    type: Number,
    description: 'Role Id',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly roleId: number;

  @ApiProperty({
    type: Number,
    description: 'Perfil Id',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly perfilId: number;
}
