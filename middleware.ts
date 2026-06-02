import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  if (pathname.startsWith('/dashboard')) {
    const token = request.cookies.get('sb-access-token') || request.cookies.get('sb-yrmaamdelwjwalrdystx-auth-token')
    if (!token) return NextResponse.redirect(new URL('/auth/login', request.url))
  }
  return NextResponse.next()
}

export const config = { matcher: ['/dashboard/:path*'] }
