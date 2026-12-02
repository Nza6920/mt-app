import { IncomingMessage } from 'node:http'
import { handleKoaRequest, isKoaRoute } from '../index'

export default defineEventHandler(async (event) => {
  if (!isKoaRoute(getRequestURL(event).pathname, event.method)) return

  const request = event.node.req
  // Nitro's in-process SSR fetches carry an already buffered request body.
  const body = event.method === 'POST' && !(request instanceof IncomingMessage)
    ? (await readBody(event, { strict: true })) ?? {}
    : undefined
  await handleKoaRequest(request, event.node.res, body)
})
