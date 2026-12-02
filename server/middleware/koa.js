import { IncomingMessage } from 'node:http'
import { handleKoaRequest } from '../index'

const apiPrefixes = new Set(['users', 'geo', 'search', 'category', 'cart', 'order'])

export default defineEventHandler(async (event) => {
  const [, prefix, route] = getRequestURL(event).pathname.split('/')
  if (!apiPrefixes.has(prefix) || !route) return

  const request = event.node.req
  // Nitro's in-process SSR fetches carry an already buffered request body.
  const body = event.method === 'POST' && !(request instanceof IncomingMessage)
    ? (await readBody(event, { strict: true })) ?? {}
    : undefined
  await handleKoaRequest(request, event.node.res, body)
})
