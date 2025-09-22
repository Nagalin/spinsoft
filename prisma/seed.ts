import axios from 'axios'
import { PrismaClient } from '@prisma/client'

type StationType = {
    id: number
    station_code: number
    name: string
    en_name: string
    th_short: string
    en_short: string
    chname: string
    controldivision: string | number 
    exact_km: string | number
    exact_distance: string | number
    km: string |number
    class: string | number
    lat: string 
    long: string 
    active: string | number
    giveway: string | number
    dual_track: string | number
    comment: string
}

const convertToNum = (data: string | number) => {
    return typeof data === 'string' ? parseInt(data) : data
}

const createStation = async () => {
    const prisma = new PrismaClient()
    try {
        console.log('Starting to fetch stations data...')
        const response = await axios.get<StationType[]>(`https://data.go.th/dataset/9bccd66e-8b14-414d-93d5-da044569350c/resource/70e1ac97-edfe-4751-8965-6bbe16fb21b4/download/data_station.json`)

        console.log(`Fetched ${response.data.length} stations`)

        const results = await Promise.all(response.data.map(async curr => {
          
            const station = await prisma.stations.create({
                data: {
                    id: curr.id,
                    station_code: curr.station_code,
                    name: curr.name,
                    en_name: curr.en_name,
                    th_short: curr.th_short,
                    en_short: curr.en_short,
                    chname: curr.chname,
                    controldivision: convertToNum(curr.controldivision),
                    exact_km: convertToNum(curr.exact_km),
                    exact_distance: convertToNum(curr.exact_distance),
                    km:convertToNum( curr.km),
                    class: convertToNum(curr.class),
                    long: convertToNum(curr.long),
                    lat: convertToNum(curr.long),
                    active: Boolean(curr.active),
                    giveway: Boolean(curr.giveway),
                    dual_track:  Boolean(curr.dual_track),
                    comment: curr.comment
                }
            })

            console.log(`Created station: ${station.name} (ID: ${station.id})`)
        }))

        console.log(`Successfully created ${results.length} stations`)
    } catch (error) {
        console.error('Error in createStation:', error)
    } finally {
        await prisma.$disconnect()
    }
}

createStation()