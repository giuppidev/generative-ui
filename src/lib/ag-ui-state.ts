import { z } from "zod";

export const taskSchema = z.object({
  id: z.string(),
  title: z.string(),
  done: z.boolean(),
});
export const taskBoardStateSchema = z.object({
  tasks: z.array(taskSchema),
  progress: z.number().min(0).max(100),
  focus: z.string(),
});
export type TaskBoardState = z.infer<typeof taskBoardStateSchema>;
export const INITIAL_TASK_BOARD: TaskBoardState = {
  tasks: [
    { id: "brief", title: "Definire il brief", done: true },
    { id: "prototype", title: "Preparare il prototipo", done: false },
    { id: "review", title: "Raccogliere feedback", done: false },
  ],
  progress: 33,
  focus: "Prototipo",
};
export function normalizeTaskBoard(value: unknown): TaskBoardState {
  const parsed = taskBoardStateSchema.safeParse(value);
  return parsed.success ? parsed.data : INITIAL_TASK_BOARD;
}
export function toggleTask(state: TaskBoardState, id: string): TaskBoardState {
  const tasks = state.tasks.map((task) =>
    task.id === id ? { ...task, done: !task.done } : task,
  );
  return {
    ...state,
    tasks,
    progress: tasks.length
      ? Math.round(
          (tasks.filter((task) => task.done).length / tasks.length) * 100,
        )
      : 0,
  };
}
