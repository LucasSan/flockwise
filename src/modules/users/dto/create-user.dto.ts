import { EmailNotRegisteredRule } from '@common/decorators/emailNotRegisteredRule.decorator';
import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsNumber,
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
