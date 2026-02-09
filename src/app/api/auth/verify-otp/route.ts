import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db/mongoose';
import OTP from '@/lib/db/models/OTP';
import User from '@/lib/db/models/User';
import { generateToken } from '@/lib/auth';
import { verifyOTPSchema } from '@/lib/validations/auth';
import { cookies } from 'next/headers';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validatedData = verifyOTPSchema.parse(body);

    await connectDB();

    const otpRecord = await OTP.findOne({
      email: validatedData.email,
      otp: validatedData.otp,
    });

    if (!otpRecord) {
      return NextResponse.json({ error: 'Invalid OTP' }, { status: 400 });
    }

    if (new Date() > otpRecord.expiresAt) {
      await OTP.deleteOne({ _id: otpRecord._id });
      return NextResponse.json({ error: 'OTP expired' }, { status: 400 });
    }

    const user = await User.findOneAndUpdate(
      { email: validatedData.email },
      { isEmailVerified: true },
      { new: true }
    );

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    await OTP.deleteOne({ _id: otpRecord._id });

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
        success:true,
        message: 'Email verified successfully',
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
    //   maxAge: 60 * 60 * 24 * 7,
    // });

    return response;
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return NextResponse.json({ error: error.errors }, { status: 400 });
    }
    console.error('OTP verification error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}