import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class ConfigurationService {
  constructor(private readonly configService: ConfigService) {}

  getApplicationPort(): number {
    return this.configService.get<number>('PORT', 3000);
  }

  getDatabaseHost(): string {
    return this.configService.get<string>('DB_HOST', 'localhost');
  }
}
