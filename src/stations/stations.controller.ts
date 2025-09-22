import { Controller, Get, InternalServerErrorException, Query } from '@nestjs/common'
import { StationService } from './stations.service'
import { StationsRequestDto, PaginatedStationsRequestDto } from './dto/stations.dto'

@Controller('stations')
export class StationController {
    constructor(private readonly station: StationService) {}

    @Get()
    async getClosestStation(@Query() query: StationsRequestDto) {
        try {
            const { lat, long, count } = query
            return this.station.getClosestStation(lat, long, count)
        } catch (error) {
            console.error('Error getting stations: ', error)
            throw new InternalServerErrorException()
        }
    }

    @Get('paginated')
    async getPaginatedClosestStation(@Query() query: PaginatedStationsRequestDto) {
        try {
            const { lat, long, count, page, limit } = query
            return this.station.getPaginatedClosestStation(lat, long, count, page, limit)
        } catch (error) {
            console.error('Error getting paginated stations: ', error)
            throw new InternalServerErrorException()
        }
    }
}
