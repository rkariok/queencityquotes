import "server-only";
import { Resend } from "resend";

let _resend: Resend | null = null;

export function getResend(): Resend {
  if (_resend) return _resend;
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    throw new Error("RESEND_API_KEY is not set. See SETUP.md.");
  }
  _resend = new Resend(key);
  return _resend;
}

export const FROM_EMAIL = process.env.RESEND_FROM_EMAIL ?? "leads@queencityquotes.com"; // won't actually deliver until the domain is verified in Resend, see SETUP.md
