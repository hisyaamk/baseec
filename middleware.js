import { NextResponse } from 'next/server';
import { SignJWT, jwtVerify } from 'jose';

const secretKey = new TextEncoder().encode(process.env.JWT_SECRET || 'baseec_super_secret_key_123!');

export async function middleware(request) {
  const path = request.nextUrl.pathname;
  
  // Protect /kitchen routes except /kitchen/login
  if (path.startsWith('/kitchen') && path !== '/kitchen/login') {
    const token = request.cookies.get('admin_token')?.value;
    
    if (!token) {
      return NextResponse.redirect(new URL('/kitchen/login', request.url));
    }
    
    try {
      await jwtVerify(token, secretKey);
      return NextResponse.next();
    } catch (error) {
      // Invalid token
      const response = NextResponse.redirect(new URL('/kitchen/login', request.url));
      response.cookies.delete('admin_token');
      return response;
    }
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: ['/kitchen/:path*'],
};
