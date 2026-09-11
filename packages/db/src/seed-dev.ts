import { createHash } from "node:crypto";
import { and, eq } from "drizzle-orm";
import { closeDatabase, db } from "./client";
import {
  agentDefinitions,
  agentVersions,
  triggerSubscriptions,
} from "./schema";

interface SeedAgent {
  agentId: string;
  name: string;
  ownerName: string;
  escalationOwner: string;
  riskTier:
    | "TIER_1_OBSERVE_DRAFT"
    | "TIER_2_INTERNAL_EFFECT"
    | "TIER_3_EXTERNAL_SENSITIVE"
    | "TIER_4_MONEY_CONTRACT_LEGAL";
  definition: Record<string, unknown>;
  releasedAt: Date;
  eventType: string;
  source: string;
  /** Backlog agents stay registered for visibility but cannot accept runs. */
  active?: boolean;
  /** Extra trigger subscriptions beyond the primary (eventType, source) pair above. */
  additionalTriggers?: { eventType: string; source: string }[];
}

const agents: SeedAgent[] = [
  {
    agentId: "platform.synthetic-readiness",
    name: "Platform synthetic readiness",
    ownerName: "platform-engineering",
    escalationOwner: "platform-engineering",
    riskTier: "TIER_1_OBSERVE_DRAFT",
    definition: {
      purpose: "Verify the governed runtime without external effects",
      allowedEffects: [],
    },
    releasedAt: new Date("2026-08-21T00:00:00.000Z"),
    eventType: "synthetic.platform.readiness",
    source: "local-cli",
  },
  // Agent IDs below must stay exactly as written — apps/worker/src/agent-configs.ts
  // routes on these literal strings. Risk tiers follow
  // docs/Focus4ward_Agent_Ecosystem_Tech_Implementation_Pack_v2_0.docx
  // section 7's "Risk classification" per agent; see
  // docs/adrs/0003-all-agents-synthetic-spine.md for why all 14 are seeded
  // against synthetic data rather than the doc's original sprint sequence.
  {
    agentId: "a01-lead-intake",
    name: "Lead Intake Agent",
    ownerName: "Revenue Team",
    escalationOwner: "Sales Director",
    riskTier: "TIER_2_INTERNAL_EFFECT",
    definition: {
      purpose: "Validate, enrich, score and route incoming leads",
      allowedEffects: ["notify_assignment"],
    },
    releasedAt: new Date("2026-08-30T00:00:00.000Z"),
    eventType: "lead.submitted",
    source: "web-form",
    // A lead also arrives as an email to contactus@focus4ward.ai; this is
    // the flow apps/worker/src/lead-intake-runner.ts actually drives end to
    // end (read the mailbox, assess, write CONSULTING_CRM, gate on
    // approval). "lead.submitted"/"web-form" above remains the legacy
    // structured-JSON intake path handled generically by agent-configs.ts.
    additionalTriggers: [{ eventType: "mailbox.message.received", source: "mailbox" }],
  },
  {
    agentId: "a02-event-followup",
    name: "Event Follow-up Agent",
    ownerName: "Revenue Team",
    escalationOwner: "Revenue Team Lead",
    riskTier: "TIER_3_EXTERNAL_SENSITIVE",
    definition: {
      purpose: "Send controlled event reminder and follow-up sequences",
      allowedEffects: ["send_followup"],
    },
    releasedAt: new Date("2026-08-30T00:00:00.000Z"),
    eventType: "event.reminder.due",
    source: "scheduler",
  },
  {
    agentId: "a03-crm-next-best-action",
    name: "CRM Next-Best-Action Agent",
    ownerName: "Revenue Team",
    escalationOwner: "Consulting Team Lead",
    riskTier: "TIER_2_INTERNAL_EFFECT",
    definition: {
      purpose: "Recommend a bounded next action per active opportunity",
      allowedEffects: ["send_digest"],
    },
    releasedAt: new Date("2026-08-30T00:00:00.000Z"),
    eventType: "schedule.pipeline_digest.due",
    source: "scheduler",
  },
  {
    agentId: "a04-content-factory",
    name: "Content Factory Agent",
    ownerName: "Marketing Team",
    escalationOwner: "Revenue Team",
    riskTier: "TIER_1_OBSERVE_DRAFT",
    definition: {
      purpose: "Draft channel-specific content from an approved brief",
      allowedEffects: [],
    },
    releasedAt: new Date("2026-08-30T00:00:00.000Z"),
    eventType: "campaign.brief.approved",
    source: "workbook-gateway",
  },
  {
    agentId: "a05-repurposing",
    name: "Repurposing Agent",
    ownerName: "Marketing Team",
    escalationOwner: "Revenue Team",
    riskTier: "TIER_2_INTERNAL_EFFECT",
    definition: {
      purpose: "Draft clips, articles and social variants from a recording",
      allowedEffects: [],
    },
    releasedAt: new Date("2026-08-30T00:00:00.000Z"),
    eventType: "recording.ingested",
    source: "drive",
  },
  {
    agentId: "a06-avatar-class-production",
    name: "Avatar Class Production Agent",
    ownerName: "Academy Team",
    escalationOwner: "Systems Team",
    riskTier: "TIER_2_INTERNAL_EFFECT",
    definition: {
      purpose: "Coordinate class-production component status",
      allowedEffects: [],
    },
    releasedAt: new Date("2026-08-30T00:00:00.000Z"),
    eventType: "class.production.entered",
    source: "workbook-gateway",
  },
  {
    agentId: "a07-audit-evidence",
    name: "Audit Evidence Agent",
    ownerName: "Consulting Team",
    escalationOwner: "Consulting Team Lead",
    riskTier: "TIER_3_EXTERNAL_SENSITIVE",
    definition: {
      purpose: "Inventory and classify client evidence, draft observations",
      allowedEffects: ["notify_reviewer"],
    },
    releasedAt: new Date("2026-08-30T00:00:00.000Z"),
    eventType: "audit.engagement.kickoff",
    source: "drive",
  },
  {
    agentId: "a08-revenue-cash",
    name: "Revenue & Cash Agent",
    ownerName: "Finance Team",
    escalationOwner: "Consulting Team Lead",
    riskTier: "TIER_3_EXTERNAL_SENSITIVE",
    definition: {
      purpose: "Draft the weekly financial narrative and variance table",
      allowedEffects: ["send_narrative"],
    },
    releasedAt: new Date("2026-08-30T00:00:00.000Z"),
    eventType: "schedule.weekly_financial_report.due",
    source: "scheduler",
  },
  {
    agentId: "a09-proposal-sow",
    name: "Proposal & SOW Agent",
    ownerName: "Consulting Team",
    escalationOwner: "Consulting Team Lead",
    riskTier: "TIER_4_MONEY_CONTRACT_LEGAL",
    definition: {
      purpose: "Assemble a proposal/SOW draft from approved components",
      allowedEffects: [],
    },
    releasedAt: new Date("2026-08-30T00:00:00.000Z"),
    eventType: "crm.opportunity.stage.proposal",
    source: "workbook-gateway",
  },
  {
    agentId: "a10-discovery-summarizer",
    name: "Discovery Summarizer Agent",
    ownerName: "Revenue Team",
    escalationOwner: "Consulting Team Lead",
    riskTier: "TIER_3_EXTERNAL_SENSITIVE",
    definition: {
      purpose: "Summarize a discovery call into a CRM-ready summary",
      allowedEffects: ["send_summary"],
    },
    releasedAt: new Date("2026-08-30T00:00:00.000Z"),
    eventType: "discovery.transcript.saved",
    source: "zoom",
  },
  {
    agentId: "a11-knowledge-reconciliation",
    name: "Knowledge Reconciliation Agent",
    ownerName: "Governance Team",
    escalationOwner: "Consulting Team Lead",
    riskTier: "TIER_3_EXTERNAL_SENSITIVE",
    definition: {
      purpose: "Report document drift, duplicates and conflicts",
      allowedEffects: ["send_drift_report"],
    },
    releasedAt: new Date("2026-08-30T00:00:00.000Z"),
    eventType: "schedule.knowledge_drift_review.due",
    source: "scheduler",
  },
  {
    // TIER_3 so every run is gated through the policy engine's
    // require_approval rule for that tier (see
    // packages/policy-engine/src/policy-definitions.ts), since a daily
    // brief is a real external send, not an observe/draft action.
    agentId: "a12-daily-brief",
    name: "Daily brief",
    ownerName: "platform-engineering",
    escalationOwner: "platform-engineering",
    riskTier: "TIER_3_EXTERNAL_SENSITIVE",
    definition: {
      purpose: "Generate and deliver a daily brief to the executive team",
      allowedEffects: ["send_brief"],
    },
    releasedAt: new Date("2026-08-21T00:00:00.000Z"),
    eventType: "schedule.daily_brief.due",
    source: "scheduler",
  },
  {
    agentId: "a13-inbox-triage",
    name: "Inbox Triage Agent",
    ownerName: "Customer Support",
    escalationOwner: "Support Manager",
    // TIER_3, not TIER_2: every reply A-13 drafts is approval-gated with no
    // exceptions per the pilot spec. TIER_2's built-in rules only require
    // approval for CONFIDENTIAL/RESTRICTED sensitivity — a PUBLIC/INTERNAL
    // message would have sent unreviewed under the old classification. See
    // docs/adrs/0007-a13-mailbox-and-approval-fix.md.
    riskTier: "TIER_3_EXTERNAL_SENSITIVE",
    definition: {
      purpose: "Classify inbound info@ messages, route via STAFF_DIRECTORY, draft a reply for approval",
      allowedEffects: ["acknowledge_message"],
    },
    releasedAt: new Date("2026-08-30T00:00:00.000Z"),
    eventType: "message.received",
    source: "mailbox",
  },
  {
    agentId: "a14-notion-sync",
    name: "Notion Sync Agent",
    ownerName: "Systems Team",
    escalationOwner: "Systems Team Lead",
    riskTier: "TIER_3_EXTERNAL_SENSITIVE",
    definition: {
      purpose: "Mirror approved workbook data to Notion nightly",
      allowedEffects: [],
    },
    releasedAt: new Date("2026-08-30T00:00:00.000Z"),
    eventType: "schedule.notion_sync.due",
    source: "scheduler",
  },
];

async function seedAgent(agent: SeedAgent): Promise<void> {
  await db
    .insert(agentDefinitions)
    .values({
      agentId: agent.agentId,
      name: agent.name,
      ownerName: agent.ownerName,
      escalationOwner: agent.escalationOwner,
      riskTier: agent.riskTier,
      active: agent.active ?? true,
    })
    .onConflictDoUpdate({
      target: agentDefinitions.agentId,
      set: {
        name: agent.name,
        ownerName: agent.ownerName,
        escalationOwner: agent.escalationOwner,
        riskTier: agent.riskTier,
        active: agent.active ?? true,
      },
    });

  const configHash = createHash("sha256")
    .update(JSON.stringify(agent.definition))
    .digest("hex");

  await db
    .insert(agentVersions)
    .values({
      agentId: agent.agentId,
      version: 1,
      status: "ACTIVE",
      configHash,
      definition: agent.definition,
      releasedAt: agent.releasedAt,
    })
    .onConflictDoNothing();

  const [version] = await db
    .select({ agentVersionId: agentVersions.agentVersionId })
    .from(agentVersions)
    .where(
      and(
        eq(agentVersions.agentId, agent.agentId),
        eq(agentVersions.version, 1),
      ),
    )
    .limit(1);

  if (!version) {
    throw new Error(`${agent.agentId} v1 was not created`);
  }

  const triggers = [
    { eventType: agent.eventType, source: agent.source },
    ...(agent.additionalTriggers ?? []),
  ];

  for (const trigger of triggers) {
    await db
      .insert(triggerSubscriptions)
      .values({
        agentVersionId: version.agentVersionId,
        eventType: trigger.eventType,
        source: trigger.source,
        active: true,
      })
      .onConflictDoUpdate({
        target: [
          triggerSubscriptions.agentVersionId,
          triggerSubscriptions.eventType,
          triggerSubscriptions.source,
        ],
        set: { active: true },
      });
  }

  console.log(
    `Seeded ${agent.agentId} v1 for ${agent.eventType} events from ${agent.source}.`,
  );
}

async function seed(): Promise<void> {
  for (const agent of agents) {
    await seedAgent(agent);
  }
}

void seed()
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await closeDatabase();
  });
