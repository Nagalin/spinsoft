import { Injectable, NestMiddleware } from '@nestjs/common'
import { Request, Response, NextFunction } from 'express'
import { PrismaService } from './prisma.service'

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
    constructor(private readonly prisma: PrismaService) {}

    async use(req: Request, res: Response, next: NextFunction) {
        const secretKey = req.headers['x-api-key'] as string

        if (!secretKey) 
            return res.status(403).json({ message: 'API key is required' })
        
        try {
            const isValid = await this.prisma.apiKey.findFirst({
                where: { key: secretKey }
            })

            if (!isValid) {
                return res.status(403).json({ message: 'Invalid API key' })
            }
            next()
        } catch (error) {
            console.error('Error validating API key:', error)
            return res.status(500).json({ message: 'Internal server error' })
        }
    }
}
