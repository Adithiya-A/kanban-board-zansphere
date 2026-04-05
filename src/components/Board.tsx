"use client";

import { DragDropContext, DropResult } from "@hello-pangea/dnd";
import { useKanbanStore } from "@/store/kanbanStore";
import { Column } from "./Column";
import { useEffect, useState } from "react";

const COLUMNS: { id: string; title: string; color: "red" | "yellow" | "green" }[] = [
  { id: "todo", title: "To Do", color: "red" },
  { id: "in-progress", title: "In Progress", color: "yellow" },
  { id: "done", title: "Done", color: "green" },
];

export function Board() {
  const { tasks, moveTask } = useKanbanStore();
  const [mounted, setMounted] = useState(false);

  // Avoid hydration mismatch by waiting until mounted to render dnd components
  useEffect(() => {
    setMounted(true);
  }, []);

  const onDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result;

    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;

    moveTask(draggableId, destination.droppableId, destination.index);
  };

  if (!mounted) {
    return (
      <div className="flex-1 w-full flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-blue-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="flex flex-col md:flex-row flex-1 gap-6 p-4 sm:p-6 overflow-x-auto items-center md:items-start w-full">
        {COLUMNS.map((col) => (
          <Column
            key={col.id}
            id={col.id}
            title={col.title}
            color={col.color}
            tasks={tasks.filter((t) => t.columnId === col.id)}
          />
        ))}
      </div>
    </DragDropContext>
  );
}
