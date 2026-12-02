import assert from 'node:assert/strict'
import test from 'node:test'
import { getAdminAuthFailure, isAdminAuthorizationValid } from '../middleware.ts'

function basicAuth(username: string, password: string): string {
  const credentials = Buffer.from(`${username}:${password}`, 'utf8').toString('base64')
  return `Basic ${credentials}`
}

test('accepts the configured username and password', () => {
  assert.equal(isAdminAuthorizationValid(basicAuth('portfolio-owner', 'correct horse: battery staple'), 'portfolio-owner', 'correct horse: battery staple'), true)
})

test('rejects missing, malformed, or incorrect credentials', () => {
  assert.equal(isAdminAuthorizationValid(null, 'portfolio-owner', 'secret'), false)
  assert.equal(isAdminAuthorizationValid('Bearer token', 'portfolio-owner', 'secret'), false)
  assert.equal(isAdminAuthorizationValid('Basic not-base64!', 'portfolio-owner', 'secret'), false)
  assert.equal(isAdminAuthorizationValid(basicAuth('someone-else', 'secret'), 'portfolio-owner', 'secret'), false)
  assert.equal(isAdminAuthorizationValid(basicAuth('portfolio-owner', 'wrong'), 'portfolio-owner', 'secret'), false)
})

test('supports UTF-8 credentials and colons in passwords', () => {
  assert.equal(isAdminAuthorizationValid(basicAuth('owner', 'päss:word'), 'owner', 'päss:word'), true)
})

test('fails closed if the admin credentials are not configured', () => {
  const failure = getAdminAuthFailure(null, undefined, undefined)
  assert.equal(failure?.status, 503)
  assert.equal(failure?.headers['Cache-Control'], 'no-store')
})
