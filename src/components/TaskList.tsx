"use client";

import { useState } from "react";
import TaskGroup from "./TaskGroup";
import { Task, TaskGroup as TaskGroupType } from "@/types";
import { Plus } from "lucide-react";

interface TaskListProps {
  tasks: TaskGroupType[];
  onTaskUpdate: (taskId: string, updates: Partial<Task>) => void;
  onTaskCreate: (taskData: Partial<Task>) => void;
  groupBy: "assignee" | "label";
}

export default function TaskList({
  tasks,
  onTaskUpdate,
  onTaskCreate,
  groupBy,
}: TaskListProps) {
  const [selectedTask, setSelectedTask] = useState<string | null>(null);

  const handleTaskClick = (taskId: string) => {
    setSelectedTask(selectedTask === taskId ? null : taskId);
  };

  const handleTaskToggle = (taskId: string, completed: boolean) => {
    onTaskUpdate(taskId, { completed });
  };

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50">
      <div className="max-w-4xl mx-auto p-6">
        {tasks.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">No tasks found</p>
          </div>
        ) : (
          <div className="space-y-6">
            {tasks.map((group) => (
              <TaskGroup
                key={
                  groupBy === "assignee" ? group.assignee.id : group.label?.id
                }
                group={group}
                groupBy={groupBy}
                selectedTask={selectedTask}
                onTaskClick={handleTaskClick}
                onTaskToggle={handleTaskToggle}
                onTaskCreate={onTaskCreate}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
