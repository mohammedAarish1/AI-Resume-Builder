import { NextRequest, NextResponse } from 'next/server';
import { loginSchema } from '@/lib/validations/auth';
import { verifyPassword, generateToken } from '@/lib/auth';
import { cookies } from 'next/headers';
import connectDB from '@/lib/db/mongoose';
import User from '@/lib/db/models/User';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validatedData = loginSchema.parse(body);
console.log('validatedData',validatedData)
    await connectDB();

    const isEmail = validatedData.identifier.includes('@');
    const user = await User.findOne(
      isEmail 
        ? { email: validatedData.identifier }
        : { phone: validatedData.identifier }
    );
console.log('user', user)
    if (!user) {
      return NextResponse.json({ error: 'Invalid user id' }, { status: 401 });
    }

    const isPasswordValid = await verifyPassword(validatedData.password, user.password);

    if (!isPasswordValid) {
      return NextResponse.json({ error: 'Invalid password' }, { status: 401 });
    }

    if (!user.isEmailVerified) {
      return NextResponse.json(
        { error: 'Please verify your email first', requiresVerification: true },
        { status: 403 }
      );
    }

    const token = generateToken({ userId: user._id.toString(), email: user.email });

 const cookieStore = await cookies();
    cookieStore.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: '/',
    });

    const response = NextResponse.json(
      {
        message: 'Login successful',
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
        },
      },
      { status: 200 }
    );

    // response.cookies.set('auth-token', token, {
    //   httpOnly: true,
    //   secure: process.env.NODE_ENV === 'production',
    //   sameSite: 'lax',
    //   maxAge: 60 * 60 * 24 * 7, // 7 days
    // });

    return response;
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return NextResponse.json({ error: error.errors }, { status: 400 });
    }
    console.error('Login error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}