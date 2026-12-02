import assert from 'node:assert/strict'
import test from 'node:test'
import middleware, { createAdminSessionToken } from '../middleware.ts'

const username = 'portfolio-owner'
const secret = 'a-long-test-session-secret-with-more-than-32-bytes'

function withAdminEnvironment<T>(run: () => T): T {
  const originalUsername = process.env.ADMIN_USERNAME
  const originalSecret = process.env.ADMIN_SESSION_SECRET
  process.env.ADMIN_USERNAME = username
  process.env.ADMIN_SESSION_SECRET = secret

  try {
    return run()
  } finally {
    if (originalUsername === undefined) delete process.env.ADMIN_USERNAME
    else process.env.ADMIN_USERNAME = originalUsername
    if (originalSecret === undefined) delete process.env.ADMIN_SESSION_SECRET
    else process.env.ADMIN_SESSION_SECRET = originalSecret
  }
}

test('redirects an unauthenticated admin request to the login page', async () => {
  const response = await withAdminEnvironment(() => middleware(new Request('https://portfolio.example/admin')))
  assert.equal(response.status, 302)
  assert.equal(response.headers.get('location'), 'https://portfolio.example/admin/login')
})

test('serves the login page without a session', async () => {
  const response = await withAdminEnvironment(() => middleware(new Request('https://portfolio.example/admin/login')))
  assert.equal(response.status, 200)
  assert.equal(response.headers.get('x-middleware-next'), '1')
})

test('allows a valid session and redirects an authenticated user away from login', async () => {
  const token = createAdminSessionToken(username, secret)
  const request = new Request('https://portfolio.example/admin', {
    headers: { cookie: `portfolio_admin_session=${token}` },
  })
  const response = await withAdminEnvironment(() => middleware(request))
  assert.equal(response.status, 200)
  assert.equal(response.headers.get('x-middleware-next'), '1')

  const loginResponse = await withAdminEnvironment(() =>
    middleware(new Request('https://portfolio.example/admin/login', {
      headers: { cookie: `portfolio_admin_session=${token}` },
    })),
  )
  assert.equal(loginResponse.status, 302)
  assert.equal(loginResponse.headers.get('location'), 'https://portfolio.example/admin')
})
