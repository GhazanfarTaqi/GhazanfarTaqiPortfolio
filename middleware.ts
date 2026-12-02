import { timingSafeEqual } from 'node:crypto'
import { next } from '@vercel/functions'

export const config = {
  matcher: ['/admin', '/admin/:path*'],
}

function matchesSecret(value: string, expected: string): boolean {
  const actualBytes = Buffer.from(value, 'utf8')
  const expectedBytes = Buffer.from(expected, 'utf8')

  return actualBytes.length === expectedBytes.length && timingSafeEqual(actualBytes, expectedBytes)
}

export function isAdminAuthorizationValid(
  authorization: string | null,
  expectedUsername: string,
  expectedPassword: string,
): boolean {
  if (!authorization || authorization.slice(0, 6).toLowerCase() !== 'basic ') return false

  const encodedCredentials = authorization.slice(6)
  if (
    !encodedCredentials ||
    encodedCredentials.length > 8192 ||
    !/^[A-Za-z0-9+/]+={0,2}$/.test(encodedCredentials)
  ) {
    return false
  }

  const credentialBytes = Buffer.from(encodedCredentials, 'base64')
  if (credentialBytes.toString('base64').replace(/=+$/, '') !== encodedCredentials.replace(/=+$/, '')) {
    return false
  }

  const credentials = credentialBytes.toString('utf8')
  const separator = credentials.indexOf(':')
  if (separator < 0 || /[\u0000-\u001f\u007f]/.test(credentials)) return false

  const username = credentials.slice(0, separator)
  const password = credentials.slice(separator + 1)
  const usernameMatches = matchesSecret(username, expectedUsername)
  const passwordMatches = matchesSecret(password, expectedPassword)

  return usernameMatches && passwordMatches
}

export function getAdminAuthFailure(
  authorization: string | null,
  expectedUsername: string | undefined,
  expectedPassword: string | undefined,
): { status: 401 | 503; headers: Record<string, string>; message: string } | null {
  if (!expectedUsername || !expectedPassword) {
    return {
      status: 503,
      headers: { 'Cache-Control': 'no-store' },
      message: 'Admin authentication is not configured.',
    }
  }

  if (isAdminAuthorizationValid(authorization, expectedUsername, expectedPassword)) return null

  return {
    status: 401,
    headers: {
      'Cache-Control': 'no-store',
      'WWW-Authenticate': 'Basic realm="Portfolio admin", charset="UTF-8"',
    },
    message: 'Authentication required.',
  }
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
