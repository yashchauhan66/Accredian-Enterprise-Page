import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
  
    console.log('New Lead Received:', body);

   
    await new Promise((resolve) => setTimeout(resolve, 800));

    return NextResponse.json(
      { message: 'Lead captured successfully', data: body },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { message: 'Error processing lead', error: error },
      { status: 500 }
    );
  }
}
