import { createHash } from "node:crypto";
const hits = new Map();
export default async function handler(req, res) {
  const fail = (status) => res.status(status).json({ accepted: false });
  if (req.method !== "POST") return fail(405);
  if (!req.headers["content-type"]?.startsWith("application/json"))
    return fail(415);
  const { brief, contact, name, trap, channel } = req.body || {};
  if (
    trap ||
    ![brief, contact, name].every(
      (x) => typeof x === "string" && x.trim() && x.length <= 4000,
    ) ||
    name.length > 100 ||
    contact.length > 100 ||
    !["Email", "Phone", "WhatsApp"].includes(channel) ||
    !(
      channel === "Email" ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/ : /^\+?\d{7,15}$/
    ).test(channel === "Email" ? contact : contact.replaceAll(" ", ""))
  )
    return fail(400);
  const {
    RESEND_API_KEY,
    ENQUIRY_FROM,
    ENQUIRY_TO,
    UPSTASH_REDIS_REST_URL: url,
    UPSTASH_REDIS_REST_TOKEN: token,
  } = process.env;
  if (!RESEND_API_KEY || !ENQUIRY_FROM || !ENQUIRY_TO || !!url !== !!token)
    return fail(503);
  const ip =
    req.headers["x-vercel-forwarded-for"] ||
    req.socket.remoteAddress ||
    "unknown";
  const key =
    "brief:" +
    createHash("sha256").update(ip).digest("hex") +
    ":" +
    Math.floor(Date.now() / 600000);
  try {
    let count;
    if (url) {
      const r = await fetch(url + "/pipeline", {
        method: "POST",
        headers: {
          Authorization: "Bearer " + token,
          "Content-Type": "application/json",
        },
        body: JSON.stringify([
          ["INCR", key],
          ["EXPIRE", key, 601],
        ]),
        signal: AbortSignal.timeout(4000),
      });
      count = (await r.json())[0].result;
      if (!r.ok || !Number.isInteger(count)) return fail(503);
    } else {
      if (hits.size > 10000) hits.clear();
      count = (hits.get(key) || 0) + 1;
      hits.set(key, count);
    }
    if (count > 5) return fail(429);
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + RESEND_API_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: ENQUIRY_FROM,
        to: [ENQUIRY_TO],
        subject: "WhyG website enquiry",
        text: [name, contact, brief]
          .join("\n")
          .replace(/[\x00-\x09\x0b-\x1f\x7f]/g, ""),
      }),
      signal: AbortSignal.timeout(7000),
    });
    if (!response.ok || !(await response.json()).id) return fail(502);
    return res.status(200).json({ accepted: true });
  } catch {
    return fail(502);
  }
}
