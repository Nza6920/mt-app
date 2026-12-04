// Adapt koa-generic-session to Passport's callback-based session contract.
export function passportSession(ctx, next) {
  function attachMethods() {
    if (!ctx.session) return

    Object.defineProperties(ctx.session, {
      regenerate: {
        configurable: true,
        value(done) {
          ctx.regenerateSession()
            .then(attachMethods)
            .then(() => done(), done)
        }
      },
      save: {
        configurable: true,
        value(done) {
          // Persist the current session without reloading it or changing its ID.
          // The session middleware handles the signed cookie on response.
          Promise.resolve()
            .then(() => ctx.sessionStore.set(ctx.sessionId, ctx.session))
            .then(() => done(), done)
        }
      }
    })
  }

  attachMethods()
  return next()
}
