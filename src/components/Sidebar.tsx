"use client";

import { useState } from "react";
import {
  Mail,
  CheckSquare,
  Calendar,
  PenTool,
  Send,
  Folder,
  ChevronRight,
  Badge,
  Cross,
  Target,
  Palette,
  Diamond,
  MessageCircle,
  User,
  Plus,
} from "lucide-react";
import {
  mockSidebarItems,
  mockTeamSpaces,
  mockLabelsSidebar,
  mockConversations,
  mockChatrooms,
} from "@/data/mockData";

export default function Sidebar() {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  const toggleExpanded = (itemId: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(itemId)) {
      newExpanded.delete(itemId);
    } else {
      newExpanded.add(itemId);
    }
    setExpandedItems(newExpanded);
  };

  const getIcon = (iconName: string) => {
    const iconMap: Record<string, any> = {
      Mail,
      CheckSquare,
      Calendar,
      PenTool,
      Send,
      Folder,
      Badge,
      Cross,
      Target,
      Palette,
      Diamond,
      MessageCircle,
      User,
    };
    return iconMap[iconName] || Folder;
  };

  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col h-full">
      {/* Main Navigation */}
      <div className="p-4 space-y-1">
        {mockSidebarItems.map((item) => {
          const Icon = getIcon(item.icon);
          const isExpanded = expandedItems.has(item.id);

          return (
            <div key={item.id}>
              <button
                onClick={() => toggleExpanded(item.id)}
                className="w-full flex items-center justify-between px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md group"
              >
                <div className="flex items-center space-x-3">
                  <Icon className="w-4 h-4" />
                  <span>{item.name}</span>
                  {item.count && (
                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                      {item.count}
                    </span>
                  )}
                </div>
                <ChevronRight
                  className={`w-4 h-4 transition-transform ${
                    isExpanded ? "rotate-90" : ""
                  }`}
                />
              </button>

              {isExpanded && item.children && (
                <div className="ml-6 mt-1 space-y-1">
                  {item.children.map((child) => (
                    <div
                      key={child.id}
                      className="flex items-center space-x-2 px-3 py-1 text-sm text-gray-600"
                    >
                      <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
                      <span>{child.name}</span>
                      {child.count && (
                        <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full">
                          {child.count}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        <button className="w-full flex items-center space-x-3 px-3 py-2 text-sm text-gray-500 hover:bg-gray-100 rounded-md">
          <Plus className="w-4 h-4" />
          <span>Pin to sidebar</span>
        </button>
      </div>

      {/* Team Spaces */}
      <div className="px-4 py-2">
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
          Team spaces
        </h3>
        <div className="space-y-1">
          {mockTeamSpaces.map((space) => {
            const Icon = getIcon(space.icon);
            return (
              <button
                key={space.id}
                className="w-full flex items-center justify-between px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md"
              >
                <div className="flex items-center space-x-3">
                  <Icon className="w-4 h-4" />
                  <span>{space.name}</span>
                  {space.count && (
                    <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full">
                      {space.count}
                    </span>
                  )}
                </div>
                <ChevronRight className="w-4 h-4" />
              </button>
            );
          })}
        </div>
      </div>

      {/* Labels */}
      <div className="px-4 py-2">
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
          Labels
        </h3>
        <div className="space-y-1">
          {mockLabelsSidebar.map((label) => {
            const Icon = getIcon(label.icon);
            return (
              <button
                key={label.id}
                className="w-full flex items-center justify-between px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md"
              >
                <div className="flex items-center space-x-3">
                  <Icon className={`w-4 h-4 text-${label.color}-500`} />
                  <span>{label.name}</span>
                </div>
                <ChevronRight className="w-4 h-4" />
              </button>
            );
          })}
        </div>
      </div>

      {/* Conversations */}
      <div className="px-4 py-2">
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
          Conversations
        </h3>
        <div className="space-y-1">
          {mockConversations.map((conversation) => {
            const Icon = getIcon(conversation.icon);
            return (
              <button
                key={conversation.id}
                className="w-full flex items-center space-x-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md"
              >
                <Icon className="w-4 h-4" />
                <span>{conversation.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Chatrooms */}
      <div className="px-4 py-2">
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
          Chatrooms
        </h3>
        <div className="space-y-1">
          {mockChatrooms.map((chatroom) => (
            <button
              key={chatroom.id}
              className="w-full flex items-center space-x-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md"
            >
              <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-gray-600" />
              </div>
              <span>{chatroom.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
