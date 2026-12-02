import { next } from '@vercel/functions'
import { getAdminAuthFailure } from './admin-auth.ts'

export const config = {
  matcher: ['/admin', '/admin/:path*'],
}

export default function middleware(request: Request): Response {
  const failure = getAdminAuthFailure(
    request.headers.get('authorization'),
    process.env.ADMIN_USERNAME,
    process.env.ADMIN_PASSWORD,
  )

  return failure
    ? new Response(failure.message, { status: failure.status, headers: failure.headers })
    : next()
}
