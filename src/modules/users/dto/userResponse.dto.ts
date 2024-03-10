import { ApiProperty } from '@nestjs/swagger';
import { EvaluationTypeEnum } from '@prisma/client';
import { Type } from 'class-transformer';
import {
  IsDate,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  IsUrl,
} from 'class-validator';

export class UserProfileHeaderDto {
  @ApiProperty({
    type: String,
    description: 'User Name',
    nullable: false,
    required: true,
  })
  @IsString()
  readonly fullName: string;

  @ApiProperty({
    type: String,
    description: 'Perfil Name',
    nullable: false,
    required: true,
  })
  @IsString()
  readonly perfilName: string;

  @ApiProperty({
    type: Date,
    description: 'Joining Date',
    nullable: false,
    required: true,
  })
  @IsDate()
  @Type(() => Date)
  readonly joiningDate: Date;

  @ApiProperty({
    type: String,
    description: 'Designation',
    nullable: false,
    required: true,
  })
  @IsString()
  readonly designation: string;

  @ApiProperty({
    type: String,
    description: 'Profile Image',
    nullable: false,
    required: true,
  })
  @IsString()
  @IsUrl()
  readonly profileImg: string;

  @ApiProperty({
    type: String,
    description: 'Designation Icon',
    nullable: false,
    required: true,
  })
  @IsString()
  readonly designationIcon: string;

  @ApiProperty({
    type: String,
    description: 'Cover Image',
    nullable: false,
    required: true,
  })
  @IsString()
  @IsUrl()
  readonly coverImg: string;
}

export class UserProfileAboutDto {
  @ApiProperty({
    type: Number,
    description: 'Id',
    nullable: true,
    required: false,
  })
  @IsNumber()
  @IsOptional()
  readonly id?: number;

  @ApiProperty({
    type: String,
    description: 'Property',
    nullable: false,
    required: true,
  })
  @IsString()
  readonly property: string;

  @ApiProperty({
    type: String,
    description: 'Value',
    nullable: false,
    required: true,
  })
  @IsString()
  readonly value: string;

  @ApiProperty({
    type: String,
    description: 'Icon',
    nullable: false,
    required: true,
  })
  @IsString()
  readonly icon: string;
}

export class UserProfileTeams {
  @ApiProperty({
    type: Number,
    description: 'User Id',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly id: number;

  @ApiProperty({
    type: String,
    description: 'Full Name',
    nullable: false,
    required: true,
  })
  @IsString()
  readonly fullName: string;

  @ApiProperty({
    type: String,
    description: 'Profile Image',
    nullable: false,
    required: true,
  })
  @IsString()
  @IsUrl()
  readonly profileImg: string;

  @ApiProperty({
    type: String,
    description: 'Type',
    nullable: false,
    required: true,
    enum: EvaluationTypeEnum,
  })
  @IsEnum(EvaluationTypeEnum)
  readonly type: EvaluationTypeEnum;
}

export class UserResponseDto {
  @ApiProperty({
    type: Number,
    description: 'User Id',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly id: number;

  @ApiProperty({
    type: UserProfileHeaderDto,
    description: 'User Profile Header',
    nullable: false,
    required: true,
  })
  @Type(() => UserProfileHeaderDto)
  readonly profileHeader: UserProfileHeaderDto;

  @ApiProperty({
    type: [UserProfileAboutDto],
    description: 'User About',
    nullable: false,
    required: true,
  })
  @Type(() => UserProfileAboutDto)
  readonly about: Array<UserProfileAboutDto>;

  @ApiProperty({
    type: [UserProfileTeams],
    description: 'User Teams',
    nullable: false,
    required: true,
  })
  @Type(() => UserProfileTeams)
  readonly contacts: Array<UserProfileAboutDto>;

  @ApiProperty({
    type: [UserProfileTeams],
    description: 'User Teams',
    nullable: false,
    required: true,
  })
  @Type(() => UserProfileTeams)
  readonly teams: Array<UserProfileTeams>;
}
