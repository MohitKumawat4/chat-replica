import { NextRequest, NextResponse } from 'next/server';

// In-memory storage (in a real app, this would be a database)
let tasks = [...(await import('@/data/mockData')).mockTasks];

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const task = tasks.find(t => t.id === params.id);
  if (!task) {
    return NextResponse.json({ error: 'Task not found' }, { status: 404 });
  }
  return NextResponse.json(task);
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const taskIndex = tasks.findIndex(t => t.id === params.id);

    if (taskIndex === -1) {
      return NextResponse.json({ error: 'Task not found' }, { status: 404 });
    }

    tasks[taskIndex] = {
      ...tasks[taskIndex],
      ...body,
      updatedAt: new Date()
    };

    return NextResponse.json(tasks[taskIndex]);
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const taskIndex = tasks.findIndex(t => t.id === params.id);

  if (taskIndex === -1) {
    return NextResponse.json({ error: 'Task not found' }, { status: 404 });
  }

  tasks.splice(taskIndex, 1);
  return NextResponse.json({ success: true });
}
