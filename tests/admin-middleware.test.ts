import assert from 'node:assert/strict'
import test from 'node:test'
import middleware from '../middleware.ts'

test('rejects admin requests without credentials', async () => {
  const originalUsername = process.env.ADMIN_USERNAME
  const originalPassword = process.env.ADMIN_PASSWORD
  delete process.env.ADMIN_USERNAME
  delete process.env.ADMIN_PASSWORD

  try {
    const response = await middleware(new Request('https://portfolio.example/admin'))
    assert.equal(response.status, 503)
  } finally {
    if (originalUsername === undefined) delete process.env.ADMIN_USERNAME
    else process.env.ADMIN_USERNAME = originalUsername
    if (originalPassword === undefined) delete process.env.ADMIN_PASSWORD
    else process.env.ADMIN_PASSWORD = originalPassword
  }
})

test('challenges invalid admin credentials and passes valid requests through', async () => {
  const originalUsername = process.env.ADMIN_USERNAME
  const originalPassword = process.env.ADMIN_PASSWORD
  process.env.ADMIN_USERNAME = 'portfolio-owner'
  process.env.ADMIN_PASSWORD = 'a-test-password'

  try {
    const denied = await middleware(new Request('https://portfolio.example/admin'))
    assert.equal(denied.status, 401)
    assert.equal(denied.headers.get('www-authenticate'), 'Basic realm="Portfolio admin", charset="UTF-8"')

    const authorization = `Basic ${Buffer.from('portfolio-owner:a-test-password').toString('base64')}`
    const allowed = await middleware(new Request('https://portfolio.example/admin', { headers: { authorization } }))
    assert.equal(allowed.status, 200)
    assert.equal(allowed.headers.get('x-middleware-next'), '1')
  } finally {
    if (originalUsername === undefined) delete process.env.ADMIN_USERNAME
    else process.env.ADMIN_USERNAME = originalUsername
    if (originalPassword === undefined) delete process.env.ADMIN_PASSWORD
    else process.env.ADMIN_PASSWORD = originalPassword
  }
})
