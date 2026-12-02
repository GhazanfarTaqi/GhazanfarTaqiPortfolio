import { createHmac, timingSafeEqual } from 'node:crypto'

const SESSION_COOKIE = 'portfolio_admin_session'
const SESSION_DURATION_SECONDS = 60 * 60 * 8
const MAX_LOGIN_BODY_SIZE = 4096

function matchesSecret(value: string, expected: string): boolean {
  const actualBytes = Buffer.from(value, 'utf8')
  const expectedBytes = Buffer.from(expected, 'utf8')

  return actualBytes.length === expectedBytes.length && timingSafeEqual(actualBytes, expectedBytes)
}

function jsonResponse(body: Record<string, unknown>, status: number, headers: HeadersInit = {}): Response {
  return Response.json(body, {
    status,
    headers: { 'Cache-Control': 'no-store', ...Object.fromEntries(new Headers(headers)) },
  })
}

function createSessionToken(username: string, secret: string): string {
  const payload = Buffer.from(JSON.stringify({
    sub: username,
    exp: Math.floor(Date.now() / 1000) + SESSION_DURATION_SECONDS,
  })).toString('base64url')
  const signature = createHmac('sha256', secret).update(payload).digest('base64url')

  return `${payload}.${signature}`
}

export async function handleAdminAuthRequest(request: Request): Promise<Response> {
  if (request.method !== 'POST' && request.method !== 'DELETE') {
    return jsonResponse({ error: 'Method not allowed.' }, 405, { Allow: 'POST, DELETE' })
  }

  const origin = request.headers.get('origin')
  if (origin && origin !== new URL(request.url).origin) {
    return jsonResponse({ error: 'Cross-origin requests are not allowed.' }, 403)
  }

  const secure = new URL(request.url).protocol === 'https:'
  if (request.method === 'DELETE') {
    const cookie = `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0${secure ? '; Secure' : ''}`
    return jsonResponse({ ok: true }, 200, { 'Set-Cookie': cookie })
  }

  if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json')) {
    return jsonResponse({ error: 'Expected a JSON request.' }, 415)
  }

  const bodyText = await request.text()
  if (Buffer.byteLength(bodyText, 'utf8') > MAX_LOGIN_BODY_SIZE) {
    return jsonResponse({ error: 'Request is too large.' }, 413)
  }

  let body: unknown
  try {
    body = JSON.parse(bodyText)
  } catch (error) {
    if (error instanceof SyntaxError) return jsonResponse({ error: 'Invalid request.' }, 400)
    throw error
  }

  if (
    !body ||
    typeof body !== 'object' ||
    !('username' in body) ||
    !('password' in body) ||
    typeof body.username !== 'string' ||
    typeof body.password !== 'string'
  ) {
    return jsonResponse({ error: 'Enter a username and password.' }, 400)
  }

  const expectedUsername = process.env.ADMIN_USERNAME
  const expectedPassword = process.env.ADMIN_PASSWORD
  const sessionSecret = process.env.ADMIN_SESSION_SECRET
  if (!expectedUsername || !expectedPassword || !sessionSecret || Buffer.byteLength(sessionSecret) < 32) {
    return jsonResponse({ error: 'Admin login is not configured.' }, 503)
  }

  const usernameMatches = matchesSecret(body.username, expectedUsername)
  const passwordMatches = matchesSecret(body.password, expectedPassword)
  if (!usernameMatches || !passwordMatches) {
    return jsonResponse({ error: 'Invalid username or password.' }, 401)
  }

  const token = createSessionToken(expectedUsername, sessionSecret)
  const cookie = `${SESSION_COOKIE}=${token}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${SESSION_DURATION_SECONDS}${secure ? '; Secure' : ''}`

  return jsonResponse({ ok: true }, 200, { 'Set-Cookie': cookie })
}

export default {
  fetch: handleAdminAuthRequest,
}
