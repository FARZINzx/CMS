import {NextResponse} from 'next/server'
import type {NextRequest} from 'next/server'
import {verifySession} from '@/lib/session'

// 1. Define which routes are protected
const protectedRoutes = ['/dashboard', '/posts', '/admin','/']
// const publicRoutes = ['/login', '/', '/blog']

export default async (req: NextRequest) => {
    // 2. Check if the current route is protected
    const path = req.nextUrl.pathname
    const isProtectedRoute = protectedRoutes.some(route => path.startsWith(route))

    // 3. Decrypt the session from the cookie
    const session = await verifySession()

    // 4. Redirect Logic
    // If trying to access a protected route without a session -> Go to Login
    if (isProtectedRoute && !session?.userId) {
        return NextResponse.redirect(new URL('/login', req.nextUrl))
    }

    // If already logged in and trying to access login -> Go to Dashboard
    if (path === '/login' && session?.userId) {
        return NextResponse.redirect(new URL('/dashboard', req.nextUrl))
    }

    return NextResponse.next()
}

// 5. Configure where middleware runs (skip static files like images)
export const config = {
    matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
}