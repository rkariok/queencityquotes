import { z } from "zod";
import { TRADE_SLUGS, TIMELINE_OPTIONS } from "@/lib/domain/trades";

// A conservative disposable-email blocklist. Not exhaustive — a fast-follow
// candidate is a maintained third-party list, but this catches the common
// ones cheaply for a pilot with no external API calls.
const DISPOSABLE_EMAIL_DOMAINS = new Set([
  "mailinator.com",
  "guerrillamail.com",
  "tempmail.com",
  "10minutemail.com",
  "throwawaymail.com",
  "yopmail.com",
  "trashmail.com",
]);

export const zipSchema = z
  .string()
  .trim()
  .regex(/^\d{5}$/, "Enter a 5-digit ZIP code");

export const phoneSchema = z
  .string()
  .trim()
  .transform((v) => v.replace(/\D/g, ""))
  .refine((v) => v.length === 10, "Enter a 10-digit phone number")
  .refine((v) => !/^(\d)\1{9}$/.test(v), "Enter a valid phone number")
  .refine((v) => v !== "1234567890", "Enter a valid phone number");

export const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .email("Enter a valid email address")
  .refine((v) => {
    const domain = v.split("@")[1];
    return !DISPOSABLE_EMAIL_DOMAINS.has(domain);
  }, "Please use a permanent email address");

export const tradeSlugSchema = z.enum(TRADE_SLUGS);

export const timelineSchema = z.enum(
  TIMELINE_OPTIONS.map((t) => t.value) as [string, ...string[]]
);

// --- Trade-specific detail schemas (stored as leads.trade_details jsonb) ---

export const fencingDetailsSchema = z.object({
  fenceType: z.enum(["wood", "vinyl", "chain-link", "aluminum", "other"]),
  linearFeetEstimate: z.enum(["under-100", "100-250", "250+"]),
  reason: z.enum(["privacy", "security", "pool-code", "decorative", "pets"]),
});
export type FencingDetails = z.infer<typeof fencingDetailsSchema>;

export const decksPatiosDetailsSchema = z.object({
  material: z.enum(["wood", "composite", "pavers", "concrete", "other"]),
  sizeEstimate: z.enum(["under-200sqft", "200-400sqft", "400+sqft"]),
  structureType: z.enum(["new", "replace", "repair"]),
});
export type DecksPatiosDetails = z.infer<typeof decksPatiosDetailsSchema>;

export const flooringDetailsSchema = z.object({
  roomCount: z.enum(["1", "2-3", "4+"]),
  materialPref: z.enum(["hardwood", "lvp", "tile", "carpet", "other"]),
  sqftEstimate: z.enum(["under-500sqft", "500-1500sqft", "1500+sqft"]),
});
export type FlooringDetails = z.infer<typeof flooringDetailsSchema>;

export const tradeDetailsSchemaBySlug = {
  fencing: fencingDetailsSchema,
  "decks-patios": decksPatiosDetailsSchema,
  flooring: flooringDetailsSchema,
} as const;

// --- Full submission schema (all 3 wizard steps + hidden fields) ---

export const leadSubmissionSchema = z.object({
  requestId: z.string().uuid(), // client-generated, dedupes double form-submit
  tradeSlug: tradeSlugSchema,
  zip: zipSchema,
  tradeDetails: z.record(z.string(), z.string()), // validated against the per-trade schema server-side after tradeSlug is known
  timeline: timelineSchema,
  budgetBandIndex: z.number().int().min(0).max(2),
  fullName: z.string().trim().min(2, "Enter your full name").max(100),
  phone: phoneSchema,
  email: emailSchema,
  consentTcpa: z.literal(true, {
    errorMap: () => ({ message: "Consent is required to submit" }),
  }),
  honeypot: z.string().max(0, "").optional(), // must stay empty; a filled value trips the honeypot
  utmSource: z.string().max(100).optional(),
  utmMedium: z.string().max(100).optional(),
  utmCampaign: z.string().max(100).optional(),
});
export type LeadSubmission = z.infer<typeof leadSubmissionSchema>;

/** Re-validates tradeDetails against the trade-specific schema once tradeSlug is known. */
export function validateTradeDetails(tradeSlug: string, tradeDetails: unknown) {
  const schema = tradeDetailsSchemaBySlug[tradeSlug as keyof typeof tradeDetailsSchemaBySlug];
  if (!schema) return { success: false as const, error: "Unknown trade" };
  const result = schema.safeParse(tradeDetails);
  if (!result.success) return { success: false as const, error: result.error.message };
  return { success: true as const, data: result.data };
}

// --- Buyer-side schemas ---

export const buyerSignupSchema = z.object({
  companyName: z.string().trim().min(2).max(200),
  contactName: z.string().trim().max(100).optional(),
  email: emailSchema,
  phone: phoneSchema.optional(),
  licenseNumber: z.string().trim().max(50).optional(),
});
export type BuyerSignup = z.infer<typeof buyerSignupSchema>;

export const buyerFilterSchema = z.object({
  tradeSlug: tradeSlugSchema,
  servedZipPrefixes: z.array(z.string().regex(/^\d{3,5}$/)).min(1, "Add at least one ZIP or ZIP prefix"),
  minBudgetBandIndex: z.number().int().min(0).max(2),
  dailyCap: z.number().int().positive().nullable(),
});
export type BuyerFilter = z.infer<typeof buyerFilterSchema>;

export const disputeSchema = z.object({
  leadId: z.string().uuid(),
  category: z.enum(["disconnected_contact", "wrong_area", "wrong_trade", "duplicate"]),
});
export type DisputeSubmission = z.infer<typeof disputeSchema>;
