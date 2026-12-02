import { createHmac, timingSafeEqual } from 'node:crypto'
import { next } from '@vercel/functions'

const SESSION_COOKIE = 'portfolio_admin_session'

export const config = {
  matcher: ['/admin', '/admin/:path*'],
}

export function createAdminSessionToken(username: string, secret: string, now = Date.now()): string {
  const payload = Buffer.from(JSON.stringify({
    sub: username,
    exp: Math.floor(now / 1000) + 60 * 60 * 8,
  })).toString('base64url')
  const signature = createHmac('sha256', secret).update(payload).digest('base64url')

  return `${payload}.${signature}`
}

export function isAdminSessionValid(
  cookieHeader: string | null,
  expectedUsername: string | undefined,
  secret: string | undefined,
  now = Date.now(),
): boolean {
  if (!cookieHeader || !expectedUsername || !secret || Buffer.byteLength(secret) < 32) return false

  const cookie = cookieHeader.split(';').map((part) => part.trim()).find((part) => part.startsWith(`${SESSION_COOKIE}=`))
  const token = cookie?.slice(SESSION_COOKIE.length + 1)
  if (!token || token.length > 4096) return false

  const separator = token.lastIndexOf('.')
  if (separator <= 0) return false
  const payload = token.slice(0, separator)
  const providedSignature = Buffer.from(token.slice(separator + 1), 'base64url')
  const expectedSignature = createHmac('sha256', secret).update(payload).digest()
  if (
    providedSignature.length !== expectedSignature.length ||
    !timingSafeEqual(providedSignature, expectedSignature)
  ) {
    return false
  }

  try {
    const session = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as { sub?: unknown; exp?: unknown }
    return session.sub === expectedUsername && typeof session.exp === 'number' && session.exp > Math.floor(now / 1000)
  } catch (error) {
    if (error instanceof SyntaxError) return false
    throw error
  }
}

export default function middleware(request: Request): Response {
  const url = new URL(request.url)
  const isLoginPage = url.pathname === '/admin/login'
  const authenticated = isAdminSessionValid(
    request.headers.get('cookie'),
    process.env.ADMIN_USERNAME,
    process.env.ADMIN_SESSION_SECRET,
  )

  if (isLoginPage) {
    return authenticated
      ? Response.redirect(new URL('/admin', request.url), 302)
      : next()
  }

  if (!authenticated) {
    return Response.redirect(new URL('/admin/login', request.url), 302)
  }

  return next()
}
