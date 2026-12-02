# mt-app

The Nuxt application and Koa API run in the same Node.js process.

Use a Node.js version supported by Nuxt 4.7. The minimum version on the Node 22 line is 22.22.3. Run MongoDB and Redis locally before starting the application.

```sh
npm ci
npm run dev
```

To build and serve the application in production mode:

```sh
npm run build
npm run start
```

The server listens on port 3000 by default. Set `MONGODB_URI` to override the default local MongoDB database. Set `MT_SESSION_KEYS` to a comma-separated list of session signing keys for a deployed instance. Set `MT_UPSTREAM_URL` to override the geo and search service origin.

`npm run generate` produces static pages. Serve the Koa API from the same origin to enable interactive features on a static deployment.
