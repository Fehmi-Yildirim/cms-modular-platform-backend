import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AppLogger extends Logger {
    constructor(configService: ConfigService) {
        super(configService.get<string>('appName', 'Application'));
    }
}
