import "server-only";
import twilio from "twilio";

let _client: ReturnType<typeof twilio> | null = null;

export function getTwilioClient() {
  if (_client) return _client;
  const sid = process.env.TWILIO_ACCOUNT_SID;
  const token = process.env.TWILIO_AUTH_TOKEN;
  if (!sid || !token) {
    throw new Error(
      "TWILIO_ACCOUNT_SID/TWILIO_AUTH_TOKEN not set. A Twilio account + A2P 10DLC registration must exist first — see SETUP.md."
    );
  }
  _client = twilio(sid, token);
  return _client;
}

/** Sends an SMS. Callers must catch — A2P 10DLC registration gaps surface
 * here as delivery failures (Twilio error 30034), not as a thrown config error. */
export async function sendSms(to: string, body: string) {
  const client = getTwilioClient();
  const from = process.env.TWILIO_FROM_NUMBER;
  if (!from) throw new Error("TWILIO_FROM_NUMBER not set. See SETUP.md.");
  return client.messages.create({ to, from, body });
}
