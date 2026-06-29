import { describe,expect,it } from 'vitest'
import { weatherFor,weatherResultSchema } from './weather'
describe('weather demo',()=>{it('returns stable validated data',()=>{const first=weatherFor('Roma');expect(first).toEqual(weatherFor('Roma'));expect(weatherResultSchema.safeParse(first).success).toBe(true)});it('changes with the city seed',()=>{expect(weatherFor('Roma')).not.toEqual(weatherFor('Milano'))})})
