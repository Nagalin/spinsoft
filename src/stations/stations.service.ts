import { Injectable } from '@nestjs/common'
import { PrismaService } from 'src/prisma.service'
import { PaginationService } from '../paginations/pagination.service'

@Injectable()
export class StationService {
    constructor(private readonly pagination: PaginationService, private readonly prisma: PrismaService) { }

    calculateDistance(lat1: number, long1: number, lat2: number, long2: number) {
        const R = 6371
        const dLat = (lat2 - lat1) * Math.PI / 180
        const dLon = (long2 - long1) * Math.PI / 180
        const a =
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2)
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
        const distance = R * c
        return distance
    }

    async getAllStations() {
        return await this.prisma.stations.findMany({
            orderBy: {
                id: 'asc'
            },
            select: {
                name: true,
                en_name: true,
                lat: true,
                long: true,
            }
        })
    }

    async getClosestStation(lat: number, long: number, count: number) {
        try {

            const stations = await this.getAllStations()

            const stationsWithDistance = stations.map(curr => ({
                ...curr,
                distance: this.calculateDistance(lat, long, curr.lat, curr.long)
            }))

            const closestStations = stationsWithDistance
                .sort((a, b) => a.distance - b.distance)
                .slice(0, count)

            return closestStations
        } catch (error) {
            console.error('Error fetching closest stations:', error)
        }
    }

    async getPaginatedClosestStation(
        lat: number,
        long: number,
        count: number,
        page: number,
        limit: number) {
        const allStations = await this.getAllStations()

        const stationsWithDistance = allStations.map(station => ({
            ...station,
            distance: this.calculateDistance(lat, long, station.lat, station.long)
        }))

        const closestStations = stationsWithDistance
            .sort((a, b) => a.distance - b.distance)
            .slice(0, count)

        return this.pagination.paginate(closestStations, page, limit)
    }
}
