import { IsNotEmpty, IsNumber } from "class-validator"
import { Type } from "class-transformer"

export class StationsRequestDto {
  @Type(() => Number)
  @IsNumber()
  @IsNotEmpty()
  lat : number

  @Type(() => Number)
  @IsNumber()
  @IsNotEmpty()
  long: number

  @Type(() => Number)
  @IsNumber()
  @IsNotEmpty()
  count: number  
}


export class PaginatedStationsRequestDto extends StationsRequestDto {
    @Type(() => Number)
    @IsNumber()
    @IsNotEmpty()
    page: number
    
    @Type(() => Number)
    @IsNumber()
    @IsNotEmpty()
    limit: number

}