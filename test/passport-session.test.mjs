import assert from 'node:assert/strict'
import { once } from 'node:events'
import test from 'node:test'
import Router from '@koa/router'
import Koa from 'koa'
import bodyParser from 'koa-bodyparser'
import session from 'koa-generic-session'
import koaPassport from 'koa-passport'
import LocalStrategy from 'passport-local'
import { passportSession } from '../server/interface/utils/passport-session.mjs'

test('Koa Passport persists a regular login and clears it on logout', async (t) => {
  const passport = new koaPassport.KoaPassport()
  passport.use(new LocalStrategy((username, password, done) => {
    done(null, username === 'demo' && password === 'test-only' ? { username } : false)
  }))
  passport.serializeUser((user, done) => done(null, user))
  passport.deserializeUser((user, done) => done(null, user))

  const app = new Koa()
  app.keys = ['test-only-session-key']
  app.use(session({ key: 'mt' }))
  app.use(bodyParser())
  app.use(passportSession)
  app.use(passport.initialize())
  app.use(passport.session())

  const router = new Router()
  router.post('/signin', (ctx, next) => passport.authenticate('local', async (error, user) => {
    if (error) throw error
    if (!user) {
      ctx.status = 401
      return
    }
    await ctx.login(user)
    ctx.body = { user: user.username }
  })(ctx, next))
  router.get('/getUser', (ctx) => {
    ctx.body = { user: ctx.isAuthenticated() ? ctx.state.user.username : '' }
  })
  router.get('/exit', async (ctx) => {
    await ctx.logout()
    ctx.body = { loggedOut: !ctx.isAuthenticated() }
  })
  app.use(router.routes())

  const server = app.listen(0, '127.0.0.1')
  t.after(() => new Promise(resolve => server.close(resolve)))
  await once(server, 'listening')
  const base = `http://127.0.0.1:${server.address().port}`

  let jar = new Map()
  async function request(path, options = {}) {
    const cookie = [...jar].map(([name, value]) => `${name}=${value}`).join('; ')
    const res = await fetch(base + path, {
      ...options,
      headers: { ...options.headers, ...(cookie ? { cookie } : {}) }
    })
    for (const entry of res.headers.getSetCookie()) {
      const [pair] = entry.split(';')
      const equal = pair.indexOf('=')
      const name = pair.slice(0, equal)
      const value = pair.slice(equal + 1)
      if (value) jar.set(name, value)
      else jar.delete(name)
    }
    return res
  }

  assert.deepEqual(await (await request('/getUser')).json(), { user: '' })
  const signIn = (password) => request('/signin', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ username: 'demo', password })
  })
  const invalid = await signIn('incorrect')
  assert.equal(invalid.status, 401)
  await invalid.text()

  const valid = await signIn('test-only')
  assert.equal(valid.status, 200)
  assert.deepEqual(await valid.json(), { user: 'demo' })
  assert.ok(jar.get('mt'), 'login issues a session cookie')
  assert.deepEqual(await (await request('/getUser')).json(), { user: 'demo' })
  assert.deepEqual(await (await request('/exit')).json(), { loggedOut: true })
  assert.equal(jar.has('mt'), false, 'logout clears the session cookie')
  assert.deepEqual(await (await request('/getUser')).json(), { user: '' })
})
