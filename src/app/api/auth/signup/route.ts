import connectDB from '@/lib/db/mongoose';
import { NextRequest, NextResponse } from 'next/server';
import { signupSchema } from '@/lib/validations/auth';
import { hashPassword, generateOTP } from '@/lib/auth';
// import { sendOTPEmail } from '@/lib/email';
import User from '@/lib/db/models/User';
import OTP from '@/lib/db/models/OTP';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validatedData = signupSchema.parse(body);
    await connectDB();
    console.log('bodyy',body)

    const existingUser = await User.findOne({
      $or: [{ email: validatedData.email }, { phone: validatedData.phone }],
    });

    if (existingUser) {
      return NextResponse.json(
        { error: 'User with this email or phone already exists' },
        { status: 400 }
      );
    }

    const hashedPassword = await hashPassword(validatedData.password);

    const user = await User.create({
      name: validatedData.name,
      email: validatedData.email,
      phone: validatedData.phone,
      password: hashedPassword,
      isEmailVerified: false,
    });

    const otp = generateOTP();
    await OTP.create({
      email: validatedData.email,
      otp,
    });

    // await sendOTPEmail(validatedData.email, otp);

    return NextResponse.json(
      {
        success:true,
        message: 'Signup successful. Please verify your email.',
        userId: user._id,
      },
      { status: 201 }
    );
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return NextResponse.json({ error: error.errors }, { status: 400 });
    }
    console.error('Signup error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}