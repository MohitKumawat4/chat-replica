"use client";

import { Check, Folder, Globe, MoreVertical, User } from "lucide-react";

export default function RightSidebar() {
  return (
    <div className="w-16 bg-white border-l border-gray-200 flex flex-col items-center py-4 space-y-4">
      {/* User Profile */}
      <div className="w-8 h-8 rounded-full flex items-center justify-center">
        <img
          src="/avatars/user-red.svg"
          alt="User"
          className="w-8 h-8 rounded-full"
        />
      </div>

      {/* Utility Icons */}
      <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-md transition-colors">
        <Check className="w-5 h-5" />
      </button>

      <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-md transition-colors">
        <Folder className="w-5 h-5" />
      </button>

      <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-md transition-colors">
        <Globe className="w-5 h-5" />
      </button>

      <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-md transition-colors">
        <MoreVertical className="w-5 h-5" />
      </button>
    </div>
  );
}
