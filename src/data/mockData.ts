import { User, Label, Task, SidebarItem } from '@/types';

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'You',
    avatar: '/avatars/user-red.svg',
    email: 'you@example.com'
  },
  {
    id: '2',
    name: 'Elise Mary',
    avatar: '/avatars/user-dark.svg',
    email: 'elise@example.com'
  },
  {
    id: '3',
    name: 'Etienne',
    avatar: '/avatars/user-green.svg',
    email: 'etienne@example.com'
  },
  {
    id: '4',
    name: 'Sarah Johnson',
    avatar: '/avatars/user-red.svg',
    email: 'sarah@example.com'
  },
  {
    id: '5',
    name: 'Karl Hertz',
    avatar: '/avatars/user-red.svg',
    email: 'karl@example.com'
  }
];

export const mockLabels: Label[] = [
  { id: '1', name: 'Design', color: 'bg-orange-100 text-orange-800' },
  { id: '2', name: 'Sales', color: 'bg-red-100 text-red-800' },
  { id: '3', name: 'Support', color: 'bg-green-100 text-green-800' },
  { id: '4', name: 'Engineering', color: 'bg-gray-100 text-gray-800' },
  { id: '5', name: 'Social media campaign', color: 'bg-yellow-100 text-yellow-800' },
  { id: '6', name: 'Damaged badges', color: 'bg-gray-100 text-gray-800' },
  { id: '7', name: 'February expenses', color: 'bg-blue-100 text-blue-800' },
  { id: '8', name: 'Brochure support?', color: 'bg-purple-100 text-purple-800' }
];

export const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Sarah Johnson • Design request',
    assignee: mockUsers[0],
    labels: [mockLabels[0]],
    dueDate: new Date(),
    completed: false,
    completionStatus: '0/2',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '2',
    title: 'orphelia@nytimes.com • Partnership inquiry',
    assignee: mockUsers[0],
    labels: [mockLabels[1]],
    dueDate: new Date(),
    completed: false,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '3',
    title: 'Karl Hertz • Same deal for this year?',
    assignee: mockUsers[0],
    labels: [mockLabels[1]],
    dueDate: new Date(),
    completed: false,
    completionStatus: '0/1',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '4',
    title: 'Write blog post about sustainable badge materials',
    assignee: mockUsers[0],
    labels: [mockLabels[0], mockLabels[4]],
    dueDate: new Date(Date.now() + 24 * 60 * 60 * 1000), // Tomorrow
    completed: false,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '5',
    title: 'Organize the social media posts calendar',
    assignee: mockUsers[0],
    labels: [mockLabels[0], mockLabels[4]],
    dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // Thursday
    completed: false,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '6',
    title: 'Confirm the available options with our supplier',
    assignee: mockUsers[1],
    labels: [mockLabels[2], mockLabels[7]],
    dueDate: new Date(Date.now() - 24 * 60 * 60 * 1000), // Yesterday
    completed: false,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '7',
    title: 'Elise Mary, Shea, You • Optimize badge printing queue system',
    assignee: mockUsers[1],
    labels: [mockLabels[3]],
    dueDate: new Date(),
    completed: false,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '8',
    title: 'Conference Badge • Badge delivery ETA',
    assignee: mockUsers[1],
    labels: [mockLabels[2]],
    dueDate: new Date(Date.now() + 24 * 60 * 60 * 1000), // Tomorrow
    completed: false,
    completionStatus: '0/1',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '9',
    title: 'Set up bulk badge printing workflow',
    assignee: mockUsers[2],
    labels: [],
    dueDate: new Date(Date.now() - 24 * 60 * 60 * 1000), // Yesterday
    completed: false,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '10',
    title: 'Contact the delivery partner',
    assignee: mockUsers[2],
    labels: [mockLabels[2], mockLabels[5]],
    dueDate: new Date(),
    completed: false,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '11',
    title: 'Forward expenses to the accountant',
    assignee: mockUsers[2],
    labels: [mockLabels[6]],
    dueDate: new Date(),
    completed: false,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '12',
    title: 'Conference Badge • Damaged badges',
    assignee: mockUsers[2],
    labels: [mockLabels[2]],
    dueDate: new Date(),
    completed: false,
    completionStatus: '0/3',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '13',
    title: 'Update our merch catalogue',
    assignee: mockUsers[2],
    labels: [mockLabels[2], mockLabels[7]],
    dueDate: new Date(Date.now() + 24 * 60 * 60 * 1000), // Tomorrow
    completed: false,
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

export const mockSidebarItems: SidebarItem[] = [
  {
    id: 'inbox',
    name: 'Inbox',
    icon: 'Mail',
    count: 1,
    children: [
      { id: 'inbox-1', name: '1', icon: '', count: 1 },
      { id: 'inbox-5', name: '5', icon: '', count: 5 }
    ]
  },
  {
    id: 'tasks',
    name: 'Tasks',
    icon: 'CheckSquare',
    count: 5
  },
  {
    id: 'calendars',
    name: 'Calendars',
    icon: 'Calendar'
  },
  {
    id: 'drafts',
    name: 'Drafts',
    icon: 'PenTool'
  },
  {
    id: 'sent',
    name: 'Sent',
    icon: 'Send'
  },
  {
    id: 'all',
    name: 'All',
    icon: 'Folder'
  }
];

export const mockTeamSpaces = [
  { id: '1', name: 'Conference Badge', icon: 'Badge' },
  { id: '2', name: 'Support', icon: 'Cross', count: 1 },
  { id: '3', name: 'Sales', icon: 'Target', count: 3 },
  { id: '4', name: 'Design', icon: 'Palette' }
];

export const mockLabelsSidebar = [
  { id: '1', name: 'CES 2025', icon: 'Diamond', color: 'blue' },
  { id: '2', name: 'SXSW 2025', icon: 'Diamond', color: 'purple' }
];

export const mockConversations = [
  { id: '1', name: 'Partnership inquiry', icon: 'MessageCircle' },
  { id: '2', name: 'CES 2025 design inspi...', icon: 'MessageCircle' }
];

export const mockChatrooms = [
  { id: '1', name: 'Etienne', avatar: '/avatars/user-green.png' },
  { id: '2', name: 'Rafael', avatar: '/avatars/user-yellow.png' }
];
