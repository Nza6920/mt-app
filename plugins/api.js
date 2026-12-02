export default defineNuxtPlugin({
  name: 'api',
  setup() {
    const request = useRequestFetch()
    const event = import.meta.server ? useRequestEvent() : undefined

    const call = async (method, path, body, params) => {
      const response = await request.raw('/' + path.replace(/^\/+/, ''), {
        method,
        body,
        query: params,
        ignoreResponseError: true
      })
      if (event) {
        for (const cookie of response.headers.getSetCookie()) {
          event.node.res.appendHeader('set-cookie', cookie)
        }
      }
      return { status: response.status, data: response._data }
    }

    return {
      provide: {
        axios: {
          get: (path, { params } = {}) => call('GET', path, undefined, params),
          post: (path, data, { params } = {}) => call('POST', path, data, params)
        }
      }
    }
  }
})
