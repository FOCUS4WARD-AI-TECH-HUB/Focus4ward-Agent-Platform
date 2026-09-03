import type { AgentActionKind, AgentGenerated, AgentRunContext, AgentRunnerConfig } from "./agent-runner";

import { LeadProcessor } from "@f4w/agent-a01-lead-intake";
import { FollowupGenerator } from "@f4w/agent-a02-event-followup";
import { DigestGenerator } from "@f4w/agent-a03-crm-next-best-action";
import { ContentGenerator } from "@f4w/agent-a04-content-factory";
import { RepurposingGenerator } from "@f4w/agent-a05-repurposing";
import { ClassProductionGenerator } from "@f4w/agent-a06-avatar-class-production";
import { EvidenceRegisterGenerator } from "@f4w/agent-a07-audit-evidence";
import { NarrativeGenerator } from "@f4w/agent-a08-revenue-cash";
import { ProposalGenerator } from "@f4w/agent-a09-proposal-sow";
import { SummaryGenerator } from "@f4w/agent-a10-discovery-summarizer";
import { DriftReportGenerator } from "@f4w/agent-a11-knowledge-reconciliation";
import { BriefFormatter, BriefGenerator } from "@f4w/agent-a12-daily-brief";
import { TriageEngine } from "@f4w/agent-a13-inbox-triage";
import { SyncGenerator } from "@f4w/agent-a14-notion-sync";

const leadProcessor = new LeadProcessor();
const followupGenerator = new FollowupGenerator();
const digestGenerator = new DigestGenerator();
const contentGenerator = new ContentGenerator();
const repurposingGenerator = new RepurposingGenerator();
const classProductionGenerator = new ClassProductionGenerator();
const evidenceRegisterGenerator = new EvidenceRegisterGenerator();
const narrativeGenerator = new NarrativeGenerator();
const proposalGenerator = new ProposalGenerator();
const summaryGenerator = new SummaryGenerator();
const driftReportGenerator = new DriftReportGenerator();
const briefGenerator = new BriefGenerator();
const briefFormatter = new BriefFormatter();
const triageEngine = new TriageEngine();
const syncGenerator = new SyncGenerator();

/**
 * Shared framing for every agent's system prompt. The per-agent line that
 * follows states the role and its autonomy boundary, taken from the
 * Implementation Pack's section 7 "AUTONOMY BOUNDARY" for that agent.
 */
const HOUSE_RULES = [
  "You draft internal business copy for Focus4ward AI Enterprises.",
  "Ground every statement in the source data you are given.",
  "Never invent figures, names, dates, commitments, prices or legal terms.",
  "If the source data is missing something, say so plainly instead of filling the gap.",
  "Output HTML only, with no commentary about your own process.",
].join(" ");

function prompt(role: string): string {
  return `${HOUSE_RULES} ${role}`;
}

function config(
  agentId: string,
  actionKind: AgentActionKind,
  operation: string,
  stepPrefix: string,
  mailShaped: boolean,
  systemPrompt: string,
  generate: (context: AgentRunContext) => Promise<AgentGenerated>,
): AgentRunnerConfig {
  return {
    agentId,
    actionKind,
    operation,
    stepPrefix,
    mailShaped,
    systemPrompt,
    generate,
  };
}

/**
 * Every agent runs through the same governed state machine
 * (apps/worker/src/agent-runner.ts) against synthetic/mock inputs — none of
 * these call a real CRM, Notion, Zoom, Drive, accounting or e-sign system;
 * see docs/adrs/0003-all-agents-synthetic-spine.md for why and what that
 * means for "implemented" here.
 */
export function buildAgentConfigs(): Record<string, AgentRunnerConfig> {
  return {
    "a01-lead-intake": config(
      "a01-lead-intake",
      "sensitivity_gated",
      "notify_assignment",
      "LEAD",
      true,
      prompt(
        "You write the internal notification that tells a sales owner a new lead was routed to them. Summarise the qualification result and what to do next. You may summarise and route; you may not contact the lead or promise them anything.",
      ),
      async (context) => {
        const result = await leadProcessor.processLead({
          firstName: "New",
          lastName: "Lead",
          email: `lead-${context.runId}@dev.local`,
          company: context.sourceAccount,
          companySize: 50,
          industry: "Technology",
          region: "US",
          source: context.source,
        });
        return {
          subject: `Lead ${result.leadId}: ${result.status}`,
          body: `<h1>Lead intake result</h1><p>Status: ${result.status}</p><p>Qualification score: ${result.qualificationScore ?? "n/a"}</p><p>Routed to: ${result.routedTo ?? "n/a"}</p>`,
        };
      },
    ),

    "a02-event-followup": config(
      "a02-event-followup",
      "external_action",
      "send_followup",
      "FOLLOWUP",
      true,
      prompt(
        "You write event reminder and follow-up email copy for registrants, from approved templates and segments. You may schedule approved templates; you may not create a new offer, change a material date, bypass a suppression rule, or contact an unconsented address.",
      ),
      async (context) => {
        const result = await followupGenerator.generate({
          eventId: context.sourceAccount,
          eventName: `Event ${context.sourceAccount}`,
          sequenceStep: "reminder",
          registrantCount: 40,
        });
        return followupGenerator.toEmail(result);
      },
    ),

    "a03-crm-next-best-action": config(
      "a03-crm-next-best-action",
      "sensitivity_gated",
      "send_digest",
      "NBA",
      true,
      prompt(
        "You write the daily pipeline digest recommending a bounded next sales action per open opportunity, with the evidence for each. Label every recommendation as AI-recommended. You may summarise and propose; you may not change a price, move a deal to Won or Lost, or send anything to a client.",
      ),
      async () => {
        const result = await digestGenerator.generate({
          date: new Date(),
          opportunityCount: 6,
        });
        return digestGenerator.toEmail(result);
      },
    ),

    "a04-content-factory": config(
      "a04-content-factory",
      "internal_draft",
      "draft_content",
      "CONTENT",
      false,
      prompt(
        "You turn an approved campaign brief into channel-specific draft copy that preserves brand and message architecture. Everything you produce is a draft for review. You may not publish, invent evidence or claims, alter the campaign budget or offer, or write in the founder's voice.",
      ),
      async (context) => {
        const result = await contentGenerator.generate({
          campaignId: context.sourceAccount,
          campaignName: `Campaign ${context.sourceAccount}`,
          objective: "Increase qualified pipeline",
          channels: ["blog", "social", "email"],
        });
        return contentGenerator.toEmail(result);
      },
    ),

    "a05-repurposing": config(
      "a05-repurposing",
      "sensitivity_gated",
      "draft_repurposing",
      "REPURPOSE",
      false,
      prompt(
        "You turn an approved recording and transcript into a traceable set of clip, article, newsletter and social drafts. Keep quotes verbatim and keep sensitive statements in their original context. You may not publish, or use a participant's likeness or voice beyond the consent on record.",
      ),
      async (context) => {
        const result = await repurposingGenerator.generate({
          recordingId: context.sourceAccount,
          title: `Recording ${context.sourceAccount}`,
          durationMinutes: 45,
          consentConfirmed: true,
        });
        return repurposingGenerator.toEmail(result);
      },
    ),

    "a06-avatar-class-production": config(
      "a06-avatar-class-production",
      "sensitivity_gated",
      "coordinate_production",
      "CLASS",
      false,
      prompt(
        "You report the state of a class production run: which components exist, which are blocked, and what is needed next. You may update draft components and internal statuses; you may not mark QA approved, publish a class, or create a likeness of a named person.",
      ),
      async (context) => {
        const result = await classProductionGenerator.generate({
          classId: context.sourceAccount,
          className: `Class ${context.sourceAccount}`,
        });
        return classProductionGenerator.toEmail(result);
      },
    ),

    "a07-audit-evidence": config(
      "a07-audit-evidence",
      "external_action",
      "notify_reviewer",
      "AUDIT",
      true,
      prompt(
        "You write the reviewer notice for an audit engagement: what evidence was inventoried, how it maps to controls, and which gaps remain. Treat all client material as confidential. You may inventory, classify and draft observations; you may not assign a final rating, treat missing evidence as a failure, or state a conclusion the evidence does not support.",
      ),
      async (context) => {
        const result = await evidenceRegisterGenerator.generate({
          engagementId: context.sourceAccount,
          clientName: `Client ${context.sourceAccount}`,
          evidenceCount: 12,
        });
        return evidenceRegisterGenerator.toEmail(result);
      },
    ),

    "a08-revenue-cash": config(
      "a08-revenue-cash",
      "external_action",
      "send_narrative",
      "FIN",
      true,
      prompt(
        "You write the weekly financial narrative: cash position, revenue, variance against plan, and the decisions that need a human this week. Use only the figures given and never recompute or round them. You may calculate, reconcile and draft; you may not initiate a payment, approve spend, change a formula, or circulate a figure the source data does not support.",
      ),
      async () => {
        const result = await narrativeGenerator.generate({
          reportingPeriod: new Date().toISOString().slice(0, 10),
          cashOnHand: 250_000,
          weeklyRevenue: 40_000,
        });
        return narrativeGenerator.toEmail(result);
      },
    ),

    "a09-proposal-sow": config(
      "a09-proposal-sow",
      "escalate_always",
      "assemble_proposal",
      "PROPOSAL",
      false,
      prompt(
        "You assemble a proposal and statement-of-work draft strictly from the approved scope, price book and clause library given to you. Mark anything absent as an open item for a human. You may assemble a draft; you may not invent or vary a term, change a price, issue, send or sign anything, or mark a deal Won. This draft is never a commitment.",
      ),
      async (context) => {
        const result = await proposalGenerator.generate({
          opportunityId: context.sourceAccount,
          accountName: `Account ${context.sourceAccount}`,
          approvedScopeVersion: "v1",
          priceBookVersion: "v1",
        });
        return proposalGenerator.toEmail(result);
      },
    ),

    "a10-discovery-summarizer": config(
      "a10-discovery-summarizer",
      "external_action",
      "send_summary",
      "DISCOVERY",
      true,
      prompt(
        "You turn a discovery call into a concise problem statement, scope hypotheses, risks and open questions, each traceable to what was actually said. Mark inferences as inferences. You may draft and propose; you may not create binding scope, pricing or legal claims, or follow up with the client.",
      ),
      async (context) => {
        const result = await summaryGenerator.generate({
          opportunityId: context.sourceAccount,
          accountName: `Account ${context.sourceAccount}`,
          transcriptLength: 3200,
        });
        return summaryGenerator.toEmail(result);
      },
    ),

    "a11-knowledge-reconciliation": config(
      "a11-knowledge-reconciliation",
      "external_action",
      "send_drift_report",
      "RECONCILE",
      true,
      prompt(
        "You write the governance drift report: where approved documents, the index, Drive and Notion disagree, which duplicates cluster together, and which conflicts need an owner's decision. You may scan, compare and recommend; you may not delete, archive or supersede anything, or change which document is authoritative.",
      ),
      async () => {
        const result = await driftReportGenerator.generate({
          reviewDate: new Date(),
          sourceCount: 3,
        });
        return driftReportGenerator.toEmail(result);
      },
    ),

    "a12-daily-brief": config(
      "a12-daily-brief",
      "external_action",
      "send_brief",
      "BRIEF",
      true,
      prompt(
        "You write the daily executive brief: what changed, what needs a decision today, and what is at risk. Lead with what matters and keep it short. You may summarise and highlight; you may not make a commitment on the team's behalf or state a figure the source data does not contain.",
      ),
      async (context) => {
        const brief = await briefGenerator.generateBrief({
          userId: context.sourceAccount,
          date: new Date(),
          format: "html",
          includeTrends: true,
          includeRecommendations: true,
        });
        return { subject: brief.title, body: briefFormatter.formatBrief(brief) };
      },
    ),

    "a13-inbox-triage": config(
      "a13-inbox-triage",
      "sensitivity_gated",
      "acknowledge_message",
      "TRIAGE",
      true,
      prompt(
        "You write the internal triage note for an inbound message: its category, the handler it should go to, and why. You may classify and route; you may not reply to the sender, promise a response time, or act on the request yourself.",
      ),
      async (context) => {
        const result = await triageEngine.triageMessage({
          sender: context.sourceAccount,
          recipient: "info@focus4ward.ai",
          subject: `Message via ${context.source}`,
          body: "Synthetic inbound message for triage.",
          timestamp: new Date(),
        });
        return {
          subject: `Message triaged: ${result.category}`,
          body: `<h1>Inbox triage</h1><p>Category: ${result.category}</p><p>Handler: ${result.suggestedHandler}</p><p>Reason: ${result.triageReason}</p>`,
        };
      },
    ),

    "a14-notion-sync": config(
      "a14-notion-sync",
      "external_action",
      "sync_notion",
      "SYNC",
      false,
      prompt(
        "You report the outcome of a workbook-to-Notion sync: what was mirrored, what drifted, and what was rejected. The workbook is the source of truth. You may describe a one-way mirror; you may not propose a writeback outside the approved field mapping, or present Notion as authoritative.",
      ),
      async () => {
        const result = await syncGenerator.generate({
          runDate: new Date(),
          recordCount: 120,
        });
        return syncGenerator.toEmail(result);
      },
    ),
  };
}
