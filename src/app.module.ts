import { MiddlewareConsumer, Module } from '@nestjs/common'
import { StationController } from './stations/stations.controller'
import { StationModule } from './stations/stations.module'
import { StationService } from './stations/stations.service'
import { PrismaService } from './prisma.service'
import { LoggerMiddleware } from './middleware'
import { PaginationService } from './paginations/pagination.service'
import { ApiKeyService } from './api-key/api-key.service'
import { ApiKeyController } from './api-key/api-key.controller'

@Module({
  imports: [StationModule],
  controllers: [StationController, ApiKeyController],
  providers: [StationService, PrismaService, PaginationService, ApiKeyService]
})

export class AppModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggerMiddleware)
      .forRoutes('stations')
  }
}

