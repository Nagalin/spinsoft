import { Controller, Get } from '@nestjs/common';
import { ApiKeyService } from './api-key.service';

@Controller('api-key')
export class ApiKeyController {
    constructor(private readonly apiKey: ApiKeyService) {}
    
    @Get()
    async getApiKey() {
        return this.apiKey.create()
    }
}
