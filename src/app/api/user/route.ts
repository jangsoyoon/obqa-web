import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  console.log('BASE_API_URL:', process.env.API_URL);
  const { name, password } = await req.json();

  if (!name || !password) {
    return NextResponse.json({ message: 'Name and password are required' }, { status: 400 })
  }

  try {
    const response = await fetch(`${process.env.API_URL}/api/user`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, password }),
    });

    if (response.ok) {
      return NextResponse.json({ message: 'User created successfully' }, { status: 200 });
    } else {
      return NextResponse.json({ message: 'Sign-up failed.' }, { status: 400 });
    }
  } catch (error) {
    console.error('Error during sign-up:', error);
    return NextResponse.json({ message: 'An unexpected error occurred.' }, { status: 500 });
  }
}
