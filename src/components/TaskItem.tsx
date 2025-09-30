"use client";

import { Task } from "@/types";
import { format, isToday, isTomorrow, isYesterday } from "date-fns";
import { User, ArrowUpRight, MoreHorizontal } from "lucide-react";

interface TaskItemProps {
  task: Task;
  isSelected: boolean;
  onClick: () => void;
  onToggle: (completed: boolean) => void;
}

export default function TaskItem({
  task,
  isSelected,
  onClick,
  onToggle,
}: TaskItemProps) {
  const getDueDateLabel = (dueDate?: Date) => {
    if (!dueDate) return null;

    if (isToday(dueDate))
      return { text: "Today", color: "bg-gray-100 text-gray-800" };
    if (isTomorrow(dueDate))
      return { text: "Tomorrow", color: "bg-gray-100 text-gray-800" };
    if (isYesterday(dueDate))
      return { text: "Yesterday", color: "bg-red-100 text-red-800" };

    return {
      text: format(dueDate, "EEEE"),
      color: "bg-gray-100 text-gray-800",
    };
  };

  const dueDateLabel = getDueDateLabel(task.dueDate);

  return (
    <div
      className={`p-4 hover:bg-gray-50 cursor-pointer transition-colors ${
        isSelected ? "bg-blue-50 border-l-4 border-blue-500" : ""
      }`}
      onClick={onClick}
    >
      <div className="flex items-center space-x-3">
        {/* Checkbox */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggle(!task.completed);
          }}
          className={`w-4 h-4 border-2 rounded-full flex items-center justify-center ${
            task.completed
              ? "bg-blue-500 border-blue-500"
              : "border-gray-300 hover:border-gray-400"
          }`}
        >
          {task.completed && (
            <svg
              className="w-2 h-2 text-white"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
          )}
        </button>

        {/* Assignee Avatar */}
        <div className="w-6 h-6 rounded-full flex items-center justify-center">
          <img
            src={task.assignee.avatar}
            alt={task.assignee.name}
            className="w-6 h-6 rounded-full"
          />
        </div>

        {/* Task Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2">
            <h3
              className={`text-sm font-medium ${
                task.completed ? "line-through text-gray-500" : "text-gray-900"
              }`}
            >
              {task.title}
            </h3>
            {task.completionStatus && (
              <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                {task.completionStatus}
              </span>
            )}
          </div>
          {task.description && (
            <p className="text-xs text-gray-500 mt-1">{task.description}</p>
          )}
        </div>

        {/* Right side - Labels and actions */}
        <div className="flex items-center space-x-2">
          {/* Assignee */}
          <div className="w-6 h-6 rounded-full flex items-center justify-center">
            <img
              src={task.assignee.avatar}
              alt={task.assignee.name}
              className="w-6 h-6 rounded-full"
            />
          </div>

          {/* Due Date */}
          {dueDateLabel && (
            <span
              className={`text-xs px-2 py-1 rounded-full ${dueDateLabel.color}`}
            >
              {dueDateLabel.text}
            </span>
          )}

          {/* Labels */}
          {task.labels.map((label) => (
            <span
              key={label.id}
              className={`text-xs px-2 py-1 rounded-full ${label.color}`}
            >
              {label.name}
            </span>
          ))}

          {/* Arrow */}
          <ArrowUpRight className="w-4 h-4 text-gray-400" />
        </div>
      </div>
    </div>
  );
}
