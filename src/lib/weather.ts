import { z } from 'zod'

export const weatherInputSchema = z.object({ city: z.string().min(2).describe('Nome della città') })
export const weatherResultSchema = z.object({ city:z.string(), condition:z.enum(['sunny','cloudy','rainy','windy']), temperature:z.number(), humidity:z.number().int().min(0).max(100), windKph:z.number().nonnegative(), forecast:z.array(z.object({day:z.string(),low:z.number(),high:z.number()})).length(3) })
export type WeatherResult = z.infer<typeof weatherResultSchema>

export function weatherFor(city: string): WeatherResult {
  const clean = city.trim().replace(/\s+/g,' ')
  const seed = [...clean.toLowerCase()].reduce((sum,char)=>sum+char.charCodeAt(0),0)
  const conditions = ['sunny','cloudy','rainy','windy'] as const
  const temperature = 10 + seed % 22
  return { city:clean, condition:conditions[seed%conditions.length], temperature, humidity:42+seed%45, windKph:5+seed%24, forecast:['Domani','Giorno 2','Giorno 3'].map((day,index)=>({day,low:temperature-5+index,high:temperature+2+index})) }
}
