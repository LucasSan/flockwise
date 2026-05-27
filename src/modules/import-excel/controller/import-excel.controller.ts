import { Body, Controller, Post } from '@nestjs/common';
import { ImportExcelDto } from '../dto/import.dto';
import { ImportExcelService } from '../services/import-excel.service';
import { CurrentUser } from '@auth/decorators/current-user.decorator';
import { User } from '@modules/users/entities/user.entity';

@Controller('import')
export class ImportExcelController {
  constructor(private readonly importExcelService: ImportExcelService) {}

  @Post()
  async importFeedbackFromExcel(
    @Body() body: ImportExcelDto,
    @CurrentUser() user: User,
  ) {
    return this.importExcelService.importFeedbackFromExcel(body, user);
  }
}
