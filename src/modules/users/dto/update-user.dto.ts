import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';
import { ApiProperty } from '@nestjs/swagger';
import {
  IsArray,
  IsBoolean,
  IsEmail,
  IsNumber,
  IsOptional,
  IsString,
  IsUrl,
} from 'class-validator';

export class UpdateUserDto extends PartialType(CreateUserDto) {
  @ApiProperty({
    type: String,
    description: 'User Name',
    nullable: true,
    required: false,
  })
  @IsString()
  @IsOptional()
  readonly name?: string;

  @ApiProperty({
    type: String,
    description: 'User Email',
    nullable: true,
    required: false,
  })
  @IsEmail()
  @IsOptional()
  readonly email?: string;

  @ApiProperty({
    type: String,
    description: 'User Password',
    nullable: true,
    required: false,
  })
  @IsString()
  @IsOptional()
  readonly password?: string;

  @ApiProperty({
    type: String,
    description: 'User Image',
    nullable: true,
    required: false,
  })
  @IsString()
  @IsUrl()
  @IsOptional()
  readonly image?: string;

  @ApiProperty({
    type: Number,
    description: 'Organization Id',
    nullable: true,
    required: false,
  })
  @IsNumber()
  @IsOptional()
  readonly organizationId?: number;

  @ApiProperty({
    type: Number,
    description: 'Department Id',
    nullable: true,
    required: false,
  })
  @IsNumber()
  @IsOptional()
  readonly departmentId?: number;

  @ApiProperty({
    type: Number,
    description: 'Role Id',
    nullable: true,
    required: false,
  })
  @IsNumber()
  @IsOptional()
  readonly roleId?: number;

  @ApiProperty({
    type: Number,
    description: 'Perfil Id',
    nullable: true,
    required: false,
  })
  @IsNumber()
  @IsOptional()
  readonly perfilId?: number;

  @ApiProperty({
    type: Number,
    description: 'Leader Id',
    nullable: true,
    required: false,
  })
  @IsNumber()
  @IsOptional()
  readonly leaderId?: number;

  @ApiProperty({
    type: Array<number>,
    description: 'Pair Id',
    nullable: true,
    required: false,
    isArray: true,
  })
  @IsOptional()
  @IsArray()
  readonly pairId?: Array<number>;

  @ApiProperty({
    type: Number,
    description: 'Evaluation Cycle Id',
    nullable: true,
    required: false,
  })
  @IsNumber()
  @IsOptional()
  readonly evaluationCycleId?: number;

  @ApiProperty({
    type: Boolean,
    description: 'Is Active',
    nullable: true,
    required: false,
  })
  @IsBoolean()
  @IsOptional()
  readonly isActive?: boolean;
}
