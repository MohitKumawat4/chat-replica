export interface User {
  id: string;
  name: string;
  avatar: string;
  email?: string;
}

export interface Label {
  id: string;
  name: string;
  color: string;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  assignee: User;
  labels: Label[];
  dueDate?: Date;
  completed: boolean;
  completionStatus?: string; // e.g., "0/2", "0/1"
  createdAt: Date;
  updatedAt: Date;
}

export interface TaskGroup {
  assignee: User;
  tasks: Task[];
}

export interface SidebarItem {
  id: string;
  name: string;
  icon: string;
  count?: number;
  children?: SidebarItem[];
}

export interface FilterOptions {
  search: string;
  assignee?: string;
  label?: string;
  dueDate?: string;
}
