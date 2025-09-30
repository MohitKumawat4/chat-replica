"use client";

import { useState } from "react";
import TaskItem from "./TaskItem";
import { Task, TaskGroup as TaskGroupType } from "@/types";
import { ChevronDown, Plus, User } from "lucide-react";
import { format } from "date-fns";

interface TaskGroupProps {
  group: TaskGroupType;
  groupBy: "assignee" | "label";
  selectedTask: string | null;
  onTaskClick: (taskId: string) => void;
  onTaskToggle: (taskId: string, completed: boolean) => void;
  onTaskCreate: (taskData: Partial<Task>) => void;
}

export default function TaskGroup({
  group,
  groupBy,
  selectedTask,
  onTaskClick,
  onTaskToggle,
  onTaskCreate,
}: TaskGroupProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [showAddTask, setShowAddTask] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState("");

  const handleAddTask = () => {
    if (newTaskTitle.trim()) {
      onTaskCreate({
        title: newTaskTitle,
        assignee: groupBy === "assignee" ? group.assignee : undefined,
        labels: groupBy === "label" && group.label ? [group.label] : [],
      });
      setNewTaskTitle("");
      setShowAddTask(false);
    }
  };

  const getGroupTitle = () => {
    if (groupBy === "assignee") {
      return group.assignee.name;
    } else {
      return group.label?.name || "Unlabeled";
    }
  };

  const getGroupIcon = () => {
    if (groupBy === "assignee") {
      return (
        <div className="w-6 h-6 rounded-full flex items-center justify-center">
          <img
            src={group.assignee.avatar}
            alt={group.assignee.name}
            className="w-6 h-6 rounded-full"
          />
        </div>
      );
    } else {
      return (
        <div
          className={`w-4 h-4 rounded ${group.label?.color || "bg-gray-200"}`}
        ></div>
      );
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      {/* Group Header */}
      <div className="px-4 py-3 border-b border-gray-100">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center justify-between w-full text-left"
        >
          <div className="flex items-center space-x-3">
            {getGroupIcon()}
            <span className="font-medium text-gray-900">{getGroupTitle()}</span>
            <span className="text-sm text-gray-500">{group.tasks.length}</span>
          </div>
          <ChevronDown
            className={`w-4 h-4 text-gray-400 transition-transform ${
              isExpanded ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      {/* Tasks */}
      {isExpanded && (
        <div className="divide-y divide-gray-100">
          {group.tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              isSelected={selectedTask === task.id}
              onClick={() => onTaskClick(task.id)}
              onToggle={(completed) => onTaskToggle(task.id, completed)}
            />
          ))}

          {/* Add Task */}
          {showAddTask ? (
            <div className="p-4 border-t border-gray-100">
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 border border-gray-300 rounded"></div>
                <input
                  type="text"
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleAddTask()}
                  placeholder="Add a task..."
                  className="flex-1 px-2 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  autoFocus
                />
                <button
                  onClick={handleAddTask}
                  className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600"
                >
                  Add
                </button>
                <button
                  onClick={() => setShowAddTask(false)}
                  className="px-3 py-1 text-sm text-gray-500 hover:text-gray-700"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setShowAddTask(true)}
              className="w-full p-4 text-left text-gray-500 hover:text-gray-700 hover:bg-gray-50 flex items-center space-x-3"
            >
              <Plus className="w-4 h-4" />
              <span>Add a task</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
