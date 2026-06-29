import { describe,expect,it } from 'vitest'
import { comparisonSchema,roadmapSchema } from './rsc-spec'
describe('RSC component inputs',()=>{it('bounds scores before rendering',()=>{expect(comparisonSchema.safeParse({title:'x',items:[{name:'a',score:120,summary:'x'},{name:'b',score:1,summary:'y'}]}).success).toBe(false)});it('requires a useful roadmap',()=>{expect(roadmapSchema.safeParse({title:'x',steps:[]}).success).toBe(false)})})
