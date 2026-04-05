import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Task = {
  id: string;
  content: string;
  columnId: string;
};

export type KanbanState = {
  tasks: Task[];
  addTask: (content: string, columnId: string) => void;
  deleteTask: (id: string) => void;
  moveTask: (taskId: string, destColumnId: string, destIndex: number) => void;
  updateTask: (id: string, content: string) => void;
};

const initialTasks: Task[] = [
  { id: "1", content: "Understand project requirements", columnId: "todo" },
  { id: "2", content: "Design the application", columnId: "in-progress" },
  { id: "3", content: "Initialize Next.js app", columnId: "done" },
];

export const useKanbanStore = create<KanbanState>()(
  persist(
    (set) => ({
      tasks: initialTasks,
      addTask: (content, columnId) =>
        set((state) => ({
          tasks: [...state.tasks, { id: crypto.randomUUID(), content, columnId }],
        })),
      deleteTask: (id) =>
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== id),
        })),
      moveTask: (taskId, destColumnId, destIndex) =>
        set((state) => {
          const tasks = [...state.tasks];
          const taskIndex = tasks.findIndex((t) => t.id === taskId);
          if (taskIndex === -1) return state;

          const [task] = tasks.splice(taskIndex, 1);
          task.columnId = destColumnId;

          // Find all tasks in the destination column (excluding the newly inserted one)
          const destTasks = tasks.filter((t) => t.columnId === destColumnId);

          // We insert it at the specific visual index in the destination column
          let insertIndex = tasks.length; // push to end by default
          if (destIndex < destTasks.length) {
            const destTaskBeforeInsert = destTasks[destIndex];
            insertIndex = tasks.findIndex((t) => t.id === destTaskBeforeInsert.id);
          }

          tasks.splice(insertIndex, 0, task);
          return { tasks };
        }),
      updateTask: (id, content) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id ? { ...task, content } : task
          ),
        })),
    }),
    {
      name: "kanban-storage",
    }
  )
);
