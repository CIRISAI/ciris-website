# auth.ciris.ai: Apple sign-in hand-off

A separate Cloudflare Worker, not part of the website. Apple's web sign-in POSTs its
response only to a public https address, and a person's CIRIS node listens on
loopback (IPv4 only, 127.0.0.1). This Worker answers Apple's POST with a `307` to
`http://127.0.0.1:<port>/v1/auth/oauth/apple/callback`, so the browser repeats the same
POST to the node (CIRISServer#981).

- **Port:** taken from `state`, which the node issues as `<port>.<token>` (port
  1024–65535; token is its one-use CSRF token, 32 bytes as unpadded base64url, exactly 43
  characters). This is a proposed contract on CIRISServer#981; today's node sends the bare
  token, and its callback takes GET only, so end-to-end use waits for the server. Anything else gets a 400, and the
  input is never echoed back.
- **No open redirect:** the host and path are constants. Only the port comes from input.
- **Keeps nothing:** it has no storage, no `console` calls, and observability and logs
  are off in `wrangler.jsonc`.
- **DNS:** the `custom_domain` route makes Cloudflare create and own the
  `auth.ciris.ai` record. Do not add one by hand.

## Test

```
node workers/apple-auth/test.mjs
```

## Deploy

Live since 2026-12-10 as the Worker `ciris-auth`, deployed from the Cloudflare dashboard with this
`worker.mjs`: Workers Logs off, workers.dev address off, custom domain `auth.ciris.ai`. Checked
end to end in Chrome 152 on Linux: a form POST from a public https page reached a node-style listener
on 127.0.0.1 through the 307, with its whole body.

To redeploy from the repo:

This needs a Cloudflare login with access to the ciris.ai zone. The bridge's token does
not cover it.

```
cd workers/apple-auth && npx wrangler deploy
```

Apple side (in the Apple developer account): a Services ID grouped with the iOS app's
App ID, with the return URL `https://auth.ciris.ai/apple/callback`.

## Before relying on it

Test the 307 from Apple's page to the node in Safari, Chrome, Firefox and Edge. Chrome's
local network access rules may prompt or block a public page's POST to loopback.
