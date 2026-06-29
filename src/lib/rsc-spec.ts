import { z } from 'zod'
export const comparisonSchema=z.object({title:z.string(),items:z.array(z.object({name:z.string(),score:z.number().min(0).max(100),summary:z.string()})).min(2).max(4)})
export const roadmapSchema=z.object({title:z.string(),steps:z.array(z.object({label:z.string(),detail:z.string(),status:z.enum(['done','active','next'])})).min(2).max(5)})
export type Comparison=z.infer<typeof comparisonSchema>
export type Roadmap=z.infer<typeof roadmapSchema>
