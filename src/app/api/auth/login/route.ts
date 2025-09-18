import { NextRequest, NextResponse } from 'next/server';
import { DataStore } from '@/lib/datastore';

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    // Simple password check (in production, use proper password hashing)
    if (password !== 'password123') {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    const user = DataStore.findUserByEmail(email);
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 401 });
    }

    // Create a simple session token (in production, use proper JWT or session management)
    const sessionToken = Buffer.from(JSON.stringify({ userId: user.id, email: user.email })).toString('base64');

    const response = NextResponse.json({ 
      user: {
        id: user.id,
        email: user.email,
        vendorType: user.vendorType,
        name: user.name
      }
    });

    // Set session cookie
    response.cookies.set('session', sessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7 // 7 days
    });

    return response;
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}