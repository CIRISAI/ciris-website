// auth.ciris.ai: Apple web sign-in hand-off for CIRIS desktop nodes (CIRISServer#981).
//
// Apple POSTs its sign-in response (form_post: code, id_token, state, user) only to
// a public https return URL. A person's node listens on loopback, so this Worker
// answers that POST with a 307 to the node. A 307 makes the browser repeat the same
// POST, body included, to the node. The Worker reads `state` only to learn the port.
//
// It keeps nothing, logs nothing (logs and observability are off in wrangler.jsonc,
// and there is no console call here), and cannot be used as an open redirect: the
// target host and path are constants, and only the port comes from `state`, after
// it matches one exact shape.

const TARGET_HOST = "127.0.0.1";
const TARGET_PATH = "/v1/auth/oauth/apple/callback";
const CALLBACK_PATH = "/apple/callback";
const MAX_BODY = 64 * 1024; // Apple's form is a few KB; refuse anything larger.
// state = "<port>.<token>": port 1024-65535; token is the node's one-use CSRF token,
// 32 random bytes as unpadded base64url, so exactly 43 chars (CIRISServer src/auth/oauth.rs).
const STATE_RE = /^([1-9][0-9]{3,4})\.([A-Za-z0-9_-]{43})$/;

const SECURITY_HEADERS = {
  "Cache-Control": "no-store",
  "Referrer-Policy": "no-referrer",
  "X-Content-Type-Options": "nosniff",
  "Content-Security-Policy": "default-src 'none'; frame-ancestors 'none'",
};

function plain(status, text, extra = {}) {
  return new Response(text, {
    status,
    headers: { "Content-Type": "text/plain; charset=utf-8", ...SECURITY_HEADERS, ...extra },
  });
}

export function portFromState(state) {
  if (typeof state !== "string") return null;
  const m = STATE_RE.exec(state);
  if (!m) return null;
  const port = Number(m[1]);
  return port >= 1024 && port <= 65535 ? port : null;
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname !== CALLBACK_PATH) return plain(404, "Not found.\n");
    if (request.method !== "POST") {
      return plain(405, "This address only accepts Apple's sign-in response.\n", { Allow: "POST" });
    }
    const type = request.headers.get("Content-Type") || "";
    if (!type.toLowerCase().startsWith("application/x-www-form-urlencoded")) {
      return plain(415, "Unsupported content type.\n");
    }
    const declared = Number(request.headers.get("Content-Length") || "0");
    if (declared > MAX_BODY) return plain(413, "Too large.\n");
    // Read a clone, so the original body is untouched; only `state` is looked at.
    const text = await request.clone().text();
    if (text.length > MAX_BODY) return plain(413, "Too large.\n");
    const port = portFromState(new URLSearchParams(text).get("state"));
    // Never echo the input back.
    if (port === null) return plain(400, "This sign-in could not be returned to your CIRIS app. Start the sign-in again from the app.\n");
    const location = `http://${TARGET_HOST}:${port}${TARGET_PATH}`;
    return new Response(null, { status: 307, headers: { Location: location, ...SECURITY_HEADERS } });
  },
};
