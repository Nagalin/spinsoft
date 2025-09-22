import { Module } from '@nestjs/common'
import { StationService } from './stations.service'
import { PrismaService } from 'src/prisma.service'
import { PaginationService } from 'src/paginations/pagination.service'

@Module({
  providers: [StationService, PrismaService, PaginationService]
})
export class StationModule {}
