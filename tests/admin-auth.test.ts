import assert from 'node:assert/strict'
import test from 'node:test'
import { createAdminSessionToken, isAdminSessionValid } from '../middleware.ts'

const username = 'portfolio-owner'
const secret = 'a-long-test-session-secret-with-more-than-32-bytes'
const now = 1_767_279_600_000

function sessionCookie(token: string): string {
  return `portfolio_admin_session=${token}`
}

test('accepts a valid signed session cookie', () => {
  const token = createAdminSessionToken(username, secret, now)
  assert.equal(isAdminSessionValid(sessionCookie(token), username, secret, now), true)
  assert.equal(isAdminSessionValid(`theme=dark; ${sessionCookie(token)}`, username, secret, now), true)
})

test('rejects altered, expired, wrong-user, and weak-secret sessions', () => {
  const token = createAdminSessionToken(username, secret, now)
  const [payload, signature] = token.split('.')

  assert.equal(isAdminSessionValid(null, username, secret, now), false)
  assert.equal(isAdminSessionValid(sessionCookie(token), 'another-user', secret, now), false)
  assert.equal(isAdminSessionValid(sessionCookie(token), username, 'short', now), false)
  assert.equal(isAdminSessionValid(sessionCookie(`${payload}.${signature}x`), username, secret, now), false)
  assert.equal(isAdminSessionValid(sessionCookie(token), username, secret, now + 8 * 60 * 60 * 1000), false)
})
