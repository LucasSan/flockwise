import { Body, Controller, Post } from '@nestjs/common';
import { ImportExcelDto } from '../dto/import.dto';
import { ImportExcelService } from '../services/import-excel.service';

@Controller('import')
export class ImportExcelController {
  constructor(private readonly importExcelService: ImportExcelService) {}

  @Post()
  async importFeedbackFromExcel(@Body() body: ImportExcelDto) {
    return this.importExcelService.importFeedbackFromExcel(body);
  }
}
