import { Injectable } from '@nestjs/common'
import { randomBytes } from 'crypto'
import { PrismaService } from 'src/prisma.service'

@Injectable()
export class ApiKeyService {
    constructor(private readonly prisma: PrismaService) {}

    async create() {
        const newApiKey =  randomBytes(32).toString('hex') 
        await this.prisma.apiKey.create({
            data: {
                key: newApiKey
            }
        })
        return newApiKey
    }
}
