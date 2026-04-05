"use client";

import { Draggable } from "@hello-pangea/dnd";
import { Task, useKanbanStore } from "@/store/kanbanStore";
import { Trash2 } from "lucide-react";

export function TaskCard({ task, index }: { task: Task; index: number }) {
  const deleteTask = useKanbanStore((state) => state.deleteTask);
  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`group flex justify-between items-start p-3 mb-3 rounded-lg border bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 shadow-sm transition-all
            ${snapshot.isDragging ? "shadow-xl ring-2 ring-blue-500/50 scale-105 z-50 cursor-grabbing bg-slate-50 dark:bg-slate-700" : "hover:border-blue-500/50 cursor-grab"}
          `}
        >
          <p className="text-sm text-slate-700 dark:text-slate-200 select-none break-words flex-1 pr-2">{task.content}</p>
          <button 
            onClick={() => deleteTask(task.id)}
            className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-400 hover:text-red-500 mt-0.5 shrink-0"
            title="Delete task"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      )}
    </Draggable>
  );
}
