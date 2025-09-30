"use client";

import { Search, Filter, ChevronDown, Plus } from "lucide-react";

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  groupBy: "assignee" | "label";
  onGroupByChange: (groupBy: "assignee" | "label") => void;
  onAddTask: () => void;
}

export default function Header({
  searchQuery,
  onSearchChange,
  groupBy,
  onGroupByChange,
  onAddTask,
}: HeaderProps) {
  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Left side - Search and filters */}
        <div className="flex items-center space-x-4 flex-1">
          {/* Search bar */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Filter button */}
          <button className="p-2 text-gray-400 hover:text-gray-600">
            <Filter className="w-5 h-5" />
          </button>

          {/* Assignees dropdown */}
          <div className="relative">
            <button className="flex items-center space-x-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md">
              <span>Assignees</span>
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right side - Add button only */}
        <div className="flex items-center">
          <button
            onClick={onAddTask}
            className="p-2 text-gray-400 hover:text-gray-600"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Group by controls */}
      <div className="mt-4 flex items-center space-x-4">
        <span className="text-sm text-gray-500">Group by:</span>
        <div className="flex space-x-2">
          <button
            onClick={() => onGroupByChange("assignee")}
            className={`px-3 py-1 text-sm rounded-md ${
              groupBy === "assignee"
                ? "bg-blue-100 text-blue-800"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Person
          </button>
          <button
            onClick={() => onGroupByChange("label")}
            className={`px-3 py-1 text-sm rounded-md ${
              groupBy === "label"
                ? "bg-blue-100 text-blue-800"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Label
          </button>
        </div>
      </div>
    </div>
  );
}
