import handler from "./api/enquiry.js";
import assert from "node:assert/strict";
const body = {
  name: "Test",
  contact: "example@example.org",
  brief: "Test brief",
  channel: "Email",
};
function call(patch = {}) {
  return handler(
    {
      method: "POST",
      socket: { remoteAddress: "local" },
      headers: { "content-type": "application/json" },
      body: { ...body, ...patch },
    },
    { status: (n) => ({ json: () => n }) },
  );
}
delete process.env.RESEND_API_KEY;
delete process.env.UPSTASH_REDIS_REST_TOKEN;
delete process.env.UPSTASH_REDIS_REST_URL;
assert.equal(await call(), 503);
assert.equal(await call({ trap: "spam" }), 400);
assert.equal(await call({ contact: "bad" }), 400);
Object.assign(process.env, {
  ENQUIRY_FROM: "mock",
  ENQUIRY_TO: "mock",
  RESEND_API_KEY: "mock",
});
global.fetch = async () => ({ ok: false });
assert.equal(await call(), 502);
global.fetch = async () => ({ ok: true, json: async () => ({ id: "mock" }) });
for (let i = 0; i < 4; i++) assert.equal(await call(), 200);
assert.equal(await call(), 429);
console.log("API checks passed");
