import w from "./worker.mjs";
const N = "AbCdEfGhIjKlMnOpQrStUvWxYz0123456789-_AbCdE"; // 43 chars
const post = (body, path = "/apple/callback", type = "application/x-www-form-urlencoded") =>
  w.fetch(new Request("https://auth.ciris.ai" + path, { method: "POST", headers: { "Content-Type": type }, body }));
let fails = 0;
const ok = (c, m) => { if (!c) { fails++; console.log("FAIL", m); } };
let r = await post(`code=c&id_token=t&state=8080.${N}`);
ok(r.status === 307 && r.headers.get("Location") === "http://127.0.0.1:8080/v1/auth/oauth/apple/callback", "happy path");
ok(r.headers.get("Cache-Control") === "no-store", "no-store");
for (const s of [`80.${N}`, `65536.${N}`, `08080.${N}`, `8080.short`, `8080.${N}x`, `8080.${N.slice(1)}`, `8080.${N}@evil.com`, `evil.com:8080.${N}`, `8080.${N}/x`, "", `8080.${N}&x`])
  { r = await post("state=" + encodeURIComponent(s)); ok(r.status === 400, "reject " + s); ok(!(await r.text()).includes("evil"), "no echo " + s); }
r = await post("code=c"); ok(r.status === 400, "missing state");
r = await w.fetch(new Request("https://auth.ciris.ai/apple/callback")); ok(r.status === 405, "GET");
r = await post(`state=8080.${N}`, "/other"); ok(r.status === 404, "path");
r = await post(`{"state":"8080.${N}"}`, "/apple/callback", "application/json"); ok(r.status === 415, "json");
r = await post("state=" + `8080.${N}` + "&pad=" + "x".repeat(70000)); ok(r.status === 413, "size");
for (const [s, want] of [[`65535.${N}`, 307], [`1024.${N}`, 307], [`1023.${N}`, 400]])
  { r = await post("state=" + s); ok(r.status === want, "bounds " + s); }
console.log(fails ? `${fails} failed` : "all passed");
