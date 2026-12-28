import { createHash } from "node:crypto";
import { setTimeout as sleep } from "node:timers/promises";
const api = async (path, data, token) => {
  const r = await fetch("https://emial.dev/v1" + path, { method: data ? "POST" : "GET", headers: { "content-type": "application/json", ...(token && { authorization: `Bearer ${token}` }) }, body: data && JSON.stringify(data), signal: AbortSignal.timeout(40000) });
  if (!r.ok) throw new Error(`eMial API error: HTTP ${r.status}`);
  return r.json();
};
const c = await api("/challenge");
let n = 0;
while (BigInt("0x" + createHash("sha256").update(`${c.challenge}:${n}`).digest("hex")) >> BigInt(256 - c.difficulty)) n++;
const inbox = await api("/inboxes", { challenge_id: c.challenge_id, nonce: String(n) });
console.log("Send a verification email to:", inbox.address);
let otp;
for (const end = Date.now() + 300000; !otp && Date.now() < end; ) {
  const { messages } = await api(`/inboxes/${inbox.inbox_id}/messages?wait=20`, null, inbox.token);
  otp = messages.find(m => m.otp_code)?.otp_code;
  if (!otp) await sleep(2000);
}
if (otp) console.log("OTP:", otp); else { console.error("No OTP received within 5 minutes."); process.exitCode = 1; }
