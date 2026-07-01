import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import { Project } from '@/models/project';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await connectToDatabase();
    const dbProjects = await Project.find({}).sort({ createdAt: -1 }).lean();
    return NextResponse.json(dbProjects);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
