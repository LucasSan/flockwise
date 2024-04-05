import { Controller, Get } from '@nestjs/common';
import { CoreAppService } from './core-app.service';
import { IsPublic } from '@auth/decorators/is-public.decorator';

@Controller()
export class CoreAppController {
  constructor(private readonly coreAppService: CoreAppService) {}

  @Get('me')
  @IsPublic()
  getHello(): string {
    return "Hi there, I'm the core app service!";
  }
}
