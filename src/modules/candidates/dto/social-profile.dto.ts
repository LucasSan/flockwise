import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsIn, IsOptional, IsString, IsUrl, MaxLength } from 'class-validator';

const SUPPORTED_PLATFORMS = ['github', 'linkedin', 'twitter', 'portfolio', 'blog'] as const;

export class SocialProfileDto {
  @ApiProperty({ enum: SUPPORTED_PLATFORMS, description: 'Social platform identifier' })
  @IsString()
  @IsIn(SUPPORTED_PLATFORMS)
  readonly platform: string;

  @ApiProperty({ type: String, description: 'Public profile URL' })
  @IsUrl()
  @MaxLength(500)
  readonly url: string;

  @ApiPropertyOptional({ type: String, description: 'Username or handle' })
  @IsString()
  @IsOptional()
  @MaxLength(150)
  readonly username?: string;
}
