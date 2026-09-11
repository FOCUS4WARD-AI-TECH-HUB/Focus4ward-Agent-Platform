import { z } from "zod";
import type { LeadData } from "./lead-intake-agent";
import { LeadValidator } from "./lead-validator";

/** The minimum message representation A-01 is allowed to read. */
export const IncomingLeadEmailSchema = z.object({
  messageId: z.string().min(1).max(255),
  mailbox: z.literal("contactus@focus4ward.ai"),
  from: z.string().email(),
  subject: z.string().max(998).default(""),
  text: z.string().max(50_000).default(""),
  receivedAt: z.coerce.date(),
});

export type IncomingLeadEmail = z.infer<typeof IncomingLeadEmailSchema>;

export type LeadClassification = "ENTERPRISE" | "QUALIFIED" | "NURTURE" | "INVALID";

export interface LeadAssessment {
  lead: LeadData;
  classification: LeadClassification;
  score: number;
  validationErrors: string[];
  requiresApproval: true;
  approvalOwner: "John Smith";
  notificationRecipient: "Josephine";
  escalationOwner?: "Rose";
  sourceMessageId: string;
}

/**
 * Deterministic extraction keeps untrusted email out of prompts and makes the
 * scored facts reviewable. Contact-form mails may use either labelled fields
 * or a normal From header plus free-form text.
 */
export function extractLeadFromEmail(input: IncomingLeadEmail): LeadData {
  const email = IncomingLeadEmailSchema.parse(input);
  const fields = labelledFields(`${email.subject}\n${email.text}`);
  const name = fields.name ?? nameFromAddress(email.from);
  const [firstName = "Unknown", ...rest] = name.trim().split(/\s+/);
  const company = fields.company ?? fields.organization ?? domainCompany(email.from);
  const companySize = integer(fields.companysize ?? fields.employees ?? fields.headcount);

  return {
    firstName,
    lastName: rest.join(" ") || "Unknown",
    email: (fields.email ?? email.from).trim().toLowerCase(),
    phone: fields.phone,
    company,
    companySize,
    industry: fields.industry,
    region: fields.region ?? fields.country,
    source: "contactus-email",
    notes: cleanNotes(email.text),
    customFields: { sourceMessageId: email.messageId, receivedAt: email.receivedAt.toISOString() },
  };
}

export function assessIncomingLead(input: IncomingLeadEmail): LeadAssessment {
  const email = IncomingLeadEmailSchema.parse(input);
  const lead = new LeadValidator().sanitizeLead(extractLeadFromEmail(email));
  const validation = new LeadValidator().validateLead(lead);
  const score = validation.valid ? scoreLead(lead) : 0;
  const enterprise = isEnterprise(lead, email.text);

  return {
    lead,
    score,
    validationErrors: validation.errors,
    classification: !validation.valid ? "INVALID" : enterprise ? "ENTERPRISE" : score >= 50 ? "QUALIFIED" : "NURTURE",
    // A workbook write is an internal effect, but every A-01 assessment is
    // deliberately held for the platform approval queue during the pilot.
    requiresApproval: true,
    approvalOwner: "John Smith",
    notificationRecipient: "Josephine",
    escalationOwner: enterprise ? "Rose" : undefined,
    sourceMessageId: email.messageId,
  };
}

function scoreLead(lead: LeadData): number {
  let score = 0;
  if (lead.companySize && lead.companySize >= 10) score += 30;
  if (lead.companySize && lead.companySize >= 250) score += 15;
  if (lead.industry && ["technology", "finance", "healthcare"].includes(lead.industry.toLowerCase())) score += 25;
  if (lead.region) score += 10;
  if (lead.phone) score += 10;
  if (lead.notes && lead.notes.length >= 30) score += 10;
  return Math.min(score, 100);
}

function isEnterprise(lead: LeadData, text: string): boolean {
  return (lead.companySize ?? 0) >= 250 || /\b(enterprise|procurement|rfx|rfi|rfp)\b/i.test(text);
}

function labelledFields(text: string): Record<string, string> {
  const result: Record<string, string> = {};
  for (const line of text.split(/\r?\n/)) {
    const match = line.match(/^\s*([a-z][a-z _-]{1,30})\s*:\s*(.+?)\s*$/i);
    if (match?.[1] && match[2]) {
      result[match[1].replace(/[ _-]/g, "").toLowerCase()] = match[2];
    }
  }
  return result;
}

function integer(value: string | undefined): number | undefined {
  if (!value) return undefined;
  const parsed = Number.parseInt(value.replace(/[,\s]/g, ""), 10);
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : undefined;
}

function nameFromAddress(address: string): string {
  return (address.split("@")[0] ?? "Unknown").replace(/[._+-]+/g, " ");
}

function domainCompany(address: string): string {
  return address.split("@")[1]?.split(".")[0] ?? "Unknown";
}

function cleanNotes(text: string): string | undefined {
  const value = text.trim().replace(/\s+/g, " ");
  return value.length ? value.slice(0, 2_000) : undefined;
}
