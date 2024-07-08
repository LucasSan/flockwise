import { EmailNotRegisteredRule } from '@common/decorators/emailNotRegisteredRule.decorator';
import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsInt,
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateUserDto {
  @ApiProperty({
    type: String,
    description: 'User Name',
    nullable: false,
    required: true,
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  @MaxLength(150)
  readonly name: string;

  @ApiProperty({
    type: String,
    description: 'User Email',
    nullable: false,
    required: true,
  })
  @IsEmail()
  @IsNotEmpty()
  @MinLength(3)
  @MaxLength(150)
  @EmailNotRegisteredRule({ message: 'Email already registered' })
  readonly email: string;

  @ApiProperty({
    type: Number,
    description: 'Department Id',
    nullable: false,
    required: true,
  })
  @IsInt()
  @IsNotEmpty()
  readonly departmentId: number;

  @ApiProperty({
    type: Number,
    description: 'Role Id',
    nullable: false,
    required: true,
  })
  @IsInt()
  @IsNotEmpty()
  readonly roleId: number;

  @ApiProperty({
    type: Number,
    description: 'Perfil Id',
    nullable: false,
    required: true,
  })
  @IsInt()
  @IsNotEmpty()
  readonly perfilId: number;
}
