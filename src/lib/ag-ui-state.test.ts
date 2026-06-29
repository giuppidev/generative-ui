import { describe,expect,it } from 'vitest'
import { INITIAL_TASK_BOARD,normalizeTaskBoard,toggleTask } from './ag-ui-state'
describe('AG-UI task state',()=>{it('accepts a valid snapshot and rejects malformed state',()=>{expect(normalizeTaskBoard(INITIAL_TASK_BOARD)).toEqual(INITIAL_TASK_BOARD);expect(normalizeTaskBoard({tasks:'bad'})).toEqual(INITIAL_TASK_BOARD)});it('applies a UI update and recalculates progress',()=>{const next=toggleTask(INITIAL_TASK_BOARD,'prototype');expect(next.tasks[1].done).toBe(true);expect(next.progress).toBe(67)})})
