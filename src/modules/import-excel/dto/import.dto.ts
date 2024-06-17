import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class ImportExcelDto {
  @ApiProperty({
    type: String,
    description: 'File Path',
    nullable: false,
    required: true,
  })
  @IsString()
  readonly filePath: string;

  @ApiProperty({
    type: String,
    description: 'Organization Name',
    nullable: false,
    required: true,
  })
  @IsString()
  readonly organizationName: string;
}
