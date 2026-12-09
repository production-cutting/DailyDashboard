# DailyDashboard API (Cloudflare Worker)

This is the Worker behind https://dailydashboard-api.mahmoudelsayed517.workers.dev,
which the dashboard at https://production-cutting.github.io/DailyDashboard/ calls.

`index.js` is the exact file that runs on Cloudflare, bundled as deployed. It is not
generated at deploy time, so what is here is what serves the site.

## Deploy

    cd worker
    npx wrangler deploy --no-bundle

Account: the Cloudflare account that owns the `mahmoudelsayed517` workers.dev subdomain.

## The one secret

The Worker reads the Neon connection string from the `DATABASE_URL` secret. It is never
in this repo. Set it once with:

    npx wrangler secret put DATABASE_URL

Deploying the script leaves the existing secret in place; it is a separate binding.

## Schema bootstrap

`ensureSchema()` runs the "create table if not exists" statements only when something is
actually missing, and it remembers success in a per-isolate boolean. Do not go back to a
promise stored at module level: Cloudflare will not settle a promise in a request other
than the one that created it (compatibility flag
`handle_cross_request_promise_resolution`), so one request that ends early poisons every
later request on that isolate and the API answers 500 to everything. That was the
intermittent outage on 9 Dec 2026.
