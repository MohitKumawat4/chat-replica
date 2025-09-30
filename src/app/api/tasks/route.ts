import { NextRequest, NextResponse } from 'next/server';
import { mockTasks, mockUsers, mockLabels } from '@/data/mockData';
import { Task, FilterOptions } from '@/types';

// In-memory storage (in a real app, this would be a database)
let tasks = [...mockTasks];

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get('search') || '';
  const assignee = searchParams.get('assignee');
  const label = searchParams.get('label');
  const groupBy = searchParams.get('groupBy') || 'assignee';

  let filteredTasks = tasks;

  // Apply filters
  if (search) {
    filteredTasks = filteredTasks.filter(task =>
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      task.description?.toLowerCase().includes(search.toLowerCase())
    );
  }

  if (assignee) {
    filteredTasks = filteredTasks.filter(task => task.assignee.id === assignee);
  }

  if (label) {
    filteredTasks = filteredTasks.filter(task =>
      task.labels.some(l => l.id === label)
    );
  }

  // Group tasks
  if (groupBy === 'assignee') {
    const grouped = filteredTasks.reduce((acc, task) => {
      const assigneeId = task.assignee.id;
      if (!acc[assigneeId]) {
        acc[assigneeId] = {
          assignee: task.assignee,
          tasks: []
        };
      }
      acc[assigneeId].tasks.push(task);
      return acc;
    }, {} as Record<string, { assignee: any; tasks: Task[] }>);

    return NextResponse.json(Object.values(grouped));
  } else if (groupBy === 'label') {
    const grouped = filteredTasks.reduce((acc, task) => {
      task.labels.forEach(label => {
        if (!acc[label.id]) {
          acc[label.id] = {
            label,
            tasks: []
          };
        }
        acc[label.id].tasks.push(task);
      });
      return acc;
    }, {} as Record<string, { label: any; tasks: Task[] }>);

    return NextResponse.json(Object.values(grouped));
  }

  return NextResponse.json(filteredTasks);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const newTask: Task = {
      id: Date.now().toString(),
      title: body.title,
      description: body.description,
      assignee: mockUsers.find(u => u.id === body.assigneeId) || mockUsers[0],
      labels: body.labelIds?.map((id: string) => mockLabels.find(l => l.id === id)).filter(Boolean) || [],
      dueDate: body.dueDate ? new Date(body.dueDate) : undefined,
      completed: false,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    tasks.push(newTask);
    return NextResponse.json(newTask, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }
}
