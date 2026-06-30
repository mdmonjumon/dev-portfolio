import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import { Message } from '@/models/message';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    // Validation
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    await connectToDatabase();

    const newMessage = new Message({
      name,
      email,
      subject,
      message,
    });

    await newMessage.save();

    return NextResponse.json(
      { message: 'Message sent successfully!' },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Contact API Error:', error);
    return NextResponse.json(
      { error: error.message || 'An error occurred while sending your message' },
      { status: 500 }
    );
  }
}
