import { CoreAppService } from './core-app.service';
export declare class CoreAppController {
    private readonly coreAppService;
    constructor(coreAppService: CoreAppService);
    getHello(): string;
}
