import { Resend } from "resend";
import { z } from "zod";

import type { ContactFormSubmission } from "@/types/content";

const submissionSchema = z.object({
  name: z.string().trim().max(120).optional(),
  email: z.string().trim().email(),
  typeOfEnquiry: z.string().trim().max(120).optional(),
  typeOfEnquiryOther: z.string().trim().max(200).optional(),
  whereDidYouHearAboutUs: z.string().trim().max(120).optional(),
  hearAboutUsOther: z.string().trim().max(200).optional(),
  message: z.string().trim().max(5000).optional(),
  sourcePage: z.string().trim().max(500).optional(),
  sourceLink: z.string().trim().max(500).optional(),
  company: z.string().trim().max(200).optional(),
});

const keyAliases: Record<string, keyof ContactFormSubmission> = {
  email: "email",
  name: "name",
  message: "message",
  company: "company",
  sourcepage: "sourcePage",
  "source page": "sourcePage",
  sourcelink: "sourceLink",
  "source link": "sourceLink",
  typeofenquiry: "typeOfEnquiry",
  "type of enquiry": "typeOfEnquiry",
  "type of enquiry - other": "typeOfEnquiryOther",
  typeofenquiryother: "typeOfEnquiryOther",
  wheredidyouhearaboutus: "whereDidYouHearAboutUs",
  "where did you hear about us?": "whereDidYouHearAboutUs",
  hearaboutusother: "hearAboutUsOther",
  "hear about us - other": "hearAboutUsOther",
};

const requestWindowMs = 60_000;
const requestLimit = 6;
const requestStore = new Map<string, number[]>();

function normalizeKey(key: string) {
  return key.trim().toLowerCase();
}

export function normalizeContactPayload(input: Record<string, unknown>) {
  const normalized: Record<string, unknown> = {};

  for (const [key, value] of Object.entries(input)) {
    const alias = keyAliases[normalizeKey(key)];
    if (alias) {
      normalized[alias] = typeof value === "string" ? value.trim() : value;
    }
  }

  return submissionSchema.parse(normalized);
}

export function checkContactRateLimit(identifier: string) {
  const now = Date.now();
  const windowStart = now - requestWindowMs;
  const hits = (requestStore.get(identifier) || []).filter(
    (time) => time > windowStart,
  );

  if (hits.length >= requestLimit) {
    requestStore.set(identifier, hits);
    return false;
  }

  hits.push(now);
  requestStore.set(identifier, hits);
  return true;
}

export async function sendContactEmail(submission: ContactFormSubmission) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || "KOPE Website <onboarding@resend.dev>";

  if (!apiKey || !to) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("Missing Resend configuration");
    }

    console.info("Contact email skipped; missing Resend env vars.", submission);
    return;
  }

  const resend = new Resend(apiKey);

  const rows = [
    ["Name", submission.name || "Not provided"],
    ["Email", submission.email],
    ["Type of enquiry", submission.typeOfEnquiry || "Not provided"],
    [
      "Type of enquiry - other",
      submission.typeOfEnquiryOther || "Not provided",
    ],
    [
      "Where did you hear about us?",
      submission.whereDidYouHearAboutUs || "Not provided",
    ],
    ["Hear about us - other", submission.hearAboutUsOther || "Not provided"],
    ["Message", submission.message || "Not provided"],
    ["Source page", submission.sourcePage || "Not provided"],
    ["Source link", submission.sourceLink || "Not provided"],
  ];

  await resend.emails.send({
    from,
    to,
    replyTo: submission.email,
    subject: `KOPE website enquiry from ${submission.email}`,
    html: `
      <h1>New KOPE website enquiry</h1>
      <table cellpadding="8" cellspacing="0" border="1" style="border-collapse: collapse;">
        ${rows
          .map(
            ([label, value]) =>
              `<tr><th align="left">${label}</th><td>${String(value)}</td></tr>`,
          )
          .join("")}
      </table>
    `,
  });
}
