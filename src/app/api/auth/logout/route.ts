// app/api/auth/logout/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    // Get cookie store
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    // Optional: Verify token exists and is valid before logout
    // This prevents unnecessary logout attempts from unauthorized users
    if (token) {
      const decoded = verifyToken(token);
      
      if (decoded) {
        // Optional: Add token to blacklist in Redis/DB for extra security
        // await addToBlacklist(token, decoded.exp);
        
        // Optional: Log logout activity for audit trail
        console.log(`User ${decoded.userId} logged out at ${new Date().toISOString()}`);
      }
    }

    // Clear the authentication cookie
    // cookieStore.set('token', '', {
    //   httpOnly: true,
    //   secure: process.env.NODE_ENV === 'production',
    //   sameSite: 'lax',
    //   maxAge: 0, // Expire immediately
    //   path: '/',
    // });

    // Alternative: Use delete method (Next.js 15+)
    cookieStore.delete('token');

    // Return success response
    return NextResponse.json(
      {
        success: true,
        message: 'Logged out successfully',
      },
      {
        status: 200,
        headers: {
          'Cache-Control': 'no-store, no-cache, must-revalidate',
        },
      }
    );
  } catch (error) {
    console.error('Logout error:', error);
    
    // Even if there's an error, try to clear the cookie
    // try {
    //   const cookieStore = await cookies();
    //   cookieStore.set('token', '', {
    //     httpOnly: true,
    //     secure: process.env.NODE_ENV === 'production',
    //     sameSite: 'lax',
    //     maxAge: 0,
    //     path: '/',
    //   });
    // } catch (cookieError) {
    //   console.error('Failed to clear cookie:', cookieError);
    // }

    return NextResponse.json(
      {
        success: false,
        error: 'Logout failed',
        message: 'An error occurred during logout',
      },
      { status: 500 }
    );
  }
}

