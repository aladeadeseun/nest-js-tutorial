import { Controller, Get } from '@nestjs/common';
import { ReportsService } from './reports.service';
import { Public } from '../common/decorators/public.decorator';

@Controller('reports')
export class ReportsController {
    constructor(
        private readonly reportsService: ReportsService
    ){}

    @Get()
    summary(){
        return this.reportsService.summary()
    }

    @Get('email-preview')
    @Public()
    previewEmail(){
        return this.reportsService.previewEmail()
    }
}
