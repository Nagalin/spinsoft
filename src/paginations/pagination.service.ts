import { Injectable } from '@nestjs/common'

@Injectable()
export class PaginationService {

    async paginate<T>(data: T[], page: number, limit: number) {
        const totalCount = data.length
        const startIndex = (page - 1) * limit
        const endIndex = startIndex + limit
        const previousPage = startIndex > 0 ? page - 1 : null
        const nextPage = endIndex < totalCount ? page + 1 : null

        return {
            stations: data.slice(startIndex, endIndex),
            currentPage: page,
            previousPage,
            nextPage
        }
    }
}
