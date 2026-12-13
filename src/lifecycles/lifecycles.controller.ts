import { Controller, Get } from '@nestjs/common';
import { LifecyclesService } from './lifecycles.service';
import { Public } from '../common/decorators/public.decorator';

@Controller('lifecycles')
export class LifecyclesController {
    
    constructor(
        private readonly lifecycleService: LifecyclesService
    ){}

    @Get()
    @Public()
    snapshot(){
        return this.lifecycleService.snapshot()
    }
}
