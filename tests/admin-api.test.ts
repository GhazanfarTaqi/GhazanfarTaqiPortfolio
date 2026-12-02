import assert from 'node:assert/strict'
import test from 'node:test'
import { handleAdminAuthRequest } from '../api/admin/auth.ts'
import { isAdminSessionValid } from '../middleware.ts'

const username = 'portfolio-owner'
const password = 'a-test-password'
const secret = 'a-long-test-session-secret-with-more-than-32-bytes'
const environmentKeys = ['ADMIN_USERNAME', 'ADMIN_PASSWORD', 'ADMIN_SESSION_SECRET'] as const

async function withAdminEnvironment<T>(run: () => Promise<T>): Promise<T> {
  const originalValues = environmentKeys.map((key) => process.env[key])
  process.env.ADMIN_USERNAME = username
  process.env.ADMIN_PASSWORD = password
  process.env.ADMIN_SESSION_SECRET = secret

  try {
    return await run()
  } finally {
    environmentKeys.forEach((key, index) => {
      const originalValue = originalValues[index]
      if (originalValue === undefined) delete process.env[key]
      else process.env[key] = originalValue
    })
  }
}

function loginRequest(credentials: Record<string, unknown>, origin = 'https://portfolio.example'): Request {
  return new Request('https://portfolio.example/api/admin/auth', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Origin: origin },
    body: JSON.stringify(credentials),
  })
}

test('rejects invalid credentials and cross-origin login attempts', async () => {
  await withAdminEnvironment(async () => {
    const invalid = await handleAdminAuthRequest(loginRequest({ username, password: 'wrong' }))
    assert.equal(invalid.status, 401)

    const crossOrigin = await handleAdminAuthRequest(
      loginRequest({ username, password }, 'https://attacker.example'),
    )
    assert.equal(crossOrigin.status, 403)
  })
})

test('issues a secure signed session and clears it on logout', async () => {
  await withAdminEnvironment(async () => {
    const response = await handleAdminAuthRequest(loginRequest({ username, password }))
    const cookie = response.headers.get('set-cookie')

    assert.equal(response.status, 200)
    assert.match(cookie || '', /HttpOnly/)
    assert.match(cookie || '', /Secure/)
    assert.match(cookie || '', /SameSite=Strict/)
    assert.equal(isAdminSessionValid(cookie, username, secret), true)

    const logout = await handleAdminAuthRequest(new Request('https://portfolio.example/api/admin/auth', {
      method: 'DELETE',
      headers: { Origin: 'https://portfolio.example' },
    }))
    assert.equal(logout.status, 200)
    assert.match(logout.headers.get('set-cookie') || '', /Max-Age=0/)
  })
})

test('returns a configuration error if required environment values are missing', async () => {
  const originalValues = environmentKeys.map((key) => process.env[key])
  environmentKeys.forEach((key) => delete process.env[key])

  try {
    const response = await handleAdminAuthRequest(loginRequest({ username, password }))
    assert.equal(response.status, 503)
  } finally {
    environmentKeys.forEach((key, index) => {
      const originalValue = originalValues[index]
      if (originalValue === undefined) delete process.env[key]
      else process.env[key] = originalValue
    })
  }
})
