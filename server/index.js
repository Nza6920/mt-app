import Koa from 'koa'
import mongoose from 'mongoose'
import bodyParser from 'koa-bodyparser'
import session from 'koa-generic-session'
import Redis from 'koa-redis'
import json from 'koa-json'
import dbConfig from './dbs/config'
import passport from './interface/utils/passport'
import users from './interface/users'
import geo from './interface/geo'
import search from './interface/search'
import category from './interface/category'
import cart from './interface/cart'
import order from './interface/order'

const bufferedBody = Symbol('bufferedBody')
const app = new Koa()
app.keys = process.env.MT_SESSION_KEYS?.split(',') ?? ['mt', 'keyskeys']
app.proxy = true

app.use(session({
  key: 'mt',
  prefix: 'mt:uid',
  store: new Redis()
}))
app.use((ctx, next) => {
  ctx.request.body = ctx.req[bufferedBody]
  return next()
})
app.use(bodyParser({ extendTypes: ['json', 'form', 'text'] }))
app.use(json())
app.use(passport.initialize())
app.use(passport.session())

for (const router of [users, geo, search, category, cart, order]) {
  app.use(router.routes()).use(router.allowedMethods())
}

const handleRequest = app.callback()
let connection

export async function handleKoaRequest(request, response, body) {
  if (!connection) {
    connection = mongoose.connect(process.env.MONGODB_URI ?? dbConfig.dbs).catch(error => {
      connection = undefined
      throw error
    })
  }
  await connection
  request[bufferedBody] = body
  return handleRequest(request, response)
}
