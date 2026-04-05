"use client";

import { Droppable } from "@hello-pangea/dnd";
import { Task, useKanbanStore } from "@/store/kanbanStore";
import { TaskCard } from "./TaskCard";
import { Plus } from "lucide-react";
import { useState } from "react";
import { cn } from "./ThemeToggle";

interface ColumnProps {
  id: string;
  title: string;
  tasks: Task[];
  color: "red" | "yellow" | "green";
}

const colorVariants = {
  red: "hover:bg-red-500/5 hover:border-red-500/50 dark:hover:bg-red-500/10 dark:hover:border-red-500/50",
  yellow: "hover:bg-yellow-500/5 hover:border-yellow-500/50 dark:hover:bg-yellow-500/10 dark:hover:border-yellow-500/50",
  green: "hover:bg-green-500/5 hover:border-green-500/50 dark:hover:bg-green-500/10 dark:hover:border-green-500/50",
}

export function Column({ id, title, tasks, color }: ColumnProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [newTaskContent, setNewTaskContent] = useState("");
  const addTask = useKanbanStore((state) => state.addTask);

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskContent.trim()) {
      setIsAdding(false);
      return;
    }
    addTask(newTaskContent.trim(), id);
    setNewTaskContent("");
    setIsAdding(false);
  };

  return (
    <div className={cn(
      "flex flex-col w-full md:w-80 shrink-0 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-800 transition-colors duration-300 p-4 shadow-sm",
      colorVariants[color]
    )}>
      <div className="flex justify-between items-center mb-5 px-1">
        <h3 className="font-semibold text-slate-800 dark:text-slate-100 flex items-center gap-2">
          {title}
        </h3>
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-800 px-2.5 py-1 rounded-full border border-slate-200 dark:border-slate-700 shadow-sm">
          {tasks.length}
        </span>
      </div>
      
      <Droppable droppableId={id}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={cn(
              "flex-1 min-h-[150px] transition-colors rounded-xl flex flex-col gap-0",
              snapshot.isDraggingOver ? "bg-slate-200/50 dark:bg-slate-800/50" : ""
            )}
          >
            {tasks.map((task, index) => (
              <TaskCard key={task.id} task={task} index={index} />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>

      <div className="mt-2 text-sm px-1">
        {isAdding ? (
          <form onSubmit={handleAddTask}>
            <input
              autoFocus
              type="text"
              placeholder="What needs to be done?"
              className="w-full text-sm p-3 rounded-xl border border-blue-500 bg-white dark:bg-slate-800 outline-none focus:ring-4 focus:ring-blue-500/20 transition-all dark:text-white shadow-sm"
              value={newTaskContent}
              onChange={(e) => setNewTaskContent(e.target.value)}
              onBlur={() => !newTaskContent && setIsAdding(false)}
            />
          </form>
        ) : (
          <button
            onClick={() => setIsAdding(true)}
            className="flex items-center gap-2 mt-1 px-3 py-2.5 font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-200/50 dark:hover:bg-slate-800 rounded-xl transition-colors w-full"
          >
            <Plus className="w-4 h-4" />
            Add Task
          </button>
        )}
      </div>
    </div>
  );
}
