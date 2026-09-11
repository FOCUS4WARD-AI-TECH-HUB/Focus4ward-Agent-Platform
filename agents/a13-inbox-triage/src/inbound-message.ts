import type {
  IncomingMessageEmail,
  Message,
  StaffDirectoryRow,
  TriageResult,
} from "./inbox-triage-agent";
import { IncomingMessageEmailSchema } from "./inbox-triage-agent";
import { TriageEngine } from "./triage-engine";

export interface MessageAssessment {
  message: Message;
  triage: TriageResult;
  /** Resolved from STAFF_DIRECTORY by triage.suggestedHandler; undefined (never invented) when no row matches. */
  handlerName: string | undefined;
  handlerEmail: string | undefined;
  draftReply: { subject: string; body: string };
  /** Always true during the pilot — no exceptions, regardless of category or confidence. */
  requiresApproval: true;
  sourceMessageId: string;
}

/**
 * Deterministic, template-based reply drafting — never a model call. Inbound
 * mail is untrusted third-party content; ADR-0004 explicitly flags that no
 * prompt-injection delimiting exists yet for a real connector like this one,
 * so nothing from the message body is ever interpolated into an LLM prompt
 * here. The draft is plain string composition, reviewed by a human before
 * anything sends.
 */
export function assessIncomingMessage(
  input: IncomingMessageEmail,
  staffDirectory: StaffDirectoryRow[],
): Promise<MessageAssessment> {
  const email = IncomingMessageEmailSchema.parse(input);
  const message: Message = {
    sender: email.from.trim().toLowerCase(),
    recipient: email.mailbox,
    subject: email.subject || "(no subject)",
    body: email.text || "(no message body)",
    timestamp: email.receivedAt,
  };

  return new TriageEngine().triageMessage(message).then((triage) => {
    const handler = staffDirectory.find((row) => row.handlerKey === triage.suggestedHandler);

    return {
      message,
      triage,
      handlerName: handler?.name,
      handlerEmail: handler?.email,
      draftReply: draftReply(message, triage, handler),
      requiresApproval: true,
      sourceMessageId: email.messageId,
    };
  });
}

function draftReply(
  message: Message,
  triage: TriageResult,
  handler: StaffDirectoryRow | undefined,
): { subject: string; body: string } {
  const senderName = message.sender.split("@")[0]?.replace(/[._+-]+/g, " ") ?? "there";
  const subject = message.subject.toLowerCase().startsWith("re:") ? message.subject : `Re: ${message.subject}`;
  const routingLine = handler
    ? `<p>This has been routed to ${escapeHtml(handler.name)}, who will follow up with you.</p>`
    : `<p>This has been categorized as <strong>${triage.category.replace(/_/g, " ")}</strong>; a member of our team will follow up with you.</p>`;

  const body = [
    `<p>Hi ${escapeHtml(senderName)},</p>`,
    `<p>Thanks for reaching out to Focus4ward.</p>`,
    routingLine,
    `<p>— Focus4ward Support</p>`,
  ].join("");

  return { subject, body };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
