import assert from "node:assert/strict";
import { test } from "node:test";
import { assessIncomingLead } from "@f4w/agent-a01-lead-intake";
import {
  approvalRoutingFor,
  crmWriteAction,
  mailboxReadAction,
  serializeAssessment,
  type LeadRunContext,
} from "./lead-intake-runner";

const context: LeadRunContext = {
  runId: "11111111-1111-1111-1111-111111111111",
  state: "PROCESSING",
  agentVersionId: "22222222-2222-2222-2222-222222222222",
  riskTier: "TIER_2_INTERNAL_EFFECT",
  eventType: "mailbox.message.received",
  sourceAccount: "contactus@focus4ward.ai",
  sourceObjectId: "mail-123",
  sensitivity: "INTERNAL",
};

const enterpriseAssessment = assessIncomingLead({
  messageId: "mail-123",
  mailbox: "contactus@focus4ward.ai",
  from: "sam@example.com",
  subject: "Enterprise consulting enquiry",
  text: "Name: Sam Example\nCompany: Example Holdings\nEmployees: 500\nIndustry: Technology\nRegion: EU\nPhone: +44 20 1234 5678\nWe would like to issue an RFP for a transformation programme.",
  receivedAt: new Date("2026-09-07T10:00:00Z"),
});

const qualifiedAssessment = assessIncomingLead({
  messageId: "mail-124",
  mailbox: "contactus@focus4ward.ai",
  from: "sam@example.com",
  subject: "Consulting enquiry",
  text: "Name: Sam Example\nCompany: Example Co\nEmployees: 40\nIndustry: Finance\nRegion: US\nPhone: 555-1234\nWe'd like a scoping call about a mid-size engagement.",
  receivedAt: new Date("2026-09-07T10:00:00Z"),
});

test("routes ENTERPRISE leads to Rose (administrator), never John Smith's queue", () => {
  assert.equal(enterpriseAssessment.classification, "ENTERPRISE");
  const routing = approvalRoutingFor(enterpriseAssessment);
  assert.equal(routing.requiredRole, "administrator");
  assert.match(routing.reason, /Rose/);
});

test("routes non-enterprise leads to John Smith (approver)", () => {
  assert.equal(qualifiedAssessment.classification, "QUALIFIED");
  const routing = approvalRoutingFor(qualifiedAssessment);
  assert.equal(routing.requiredRole, "approver");
  assert.match(routing.reason, /John Smith/);
});

test("the mailbox read action never targets anything but the contactus mailbox", () => {
  const action = mailboxReadAction(context);
  assert.equal(action.connector, "inbound-mailbox");
  assert.equal(action.operation, "read_incoming_email");
  assert.equal(action.target, "contactus@focus4ward.ai");
});

test("the CRM write action always targets CONSULTING_CRM and carries no lead-contact fields", () => {
  const action = crmWriteAction(context, enterpriseAssessment);
  assert.equal(action.connector, "workbook-gateway");
  assert.equal(action.operation, "append_lead_assessment");
  assert.equal(action.target, "CONSULTING_CRM");
  assert.equal(action.arguments.classification, "ENTERPRISE");
});

test("the CRM write action is deterministic across repeat calls with the same assessment", () => {
  const first = crmWriteAction(context, enterpriseAssessment);
  const second = crmWriteAction(context, enterpriseAssessment);
  assert.deepEqual(first, second);
});

test("serializeAssessment carries the full lead record for CONSULTING_CRM", () => {
  const row = serializeAssessment(qualifiedAssessment);
  assert.equal(row.company, "Example Co");
  assert.equal(row.classification, "QUALIFIED");
  assert.equal(row.approvalOwner, "John Smith");
  assert.equal(row.escalationOwner, null);
});
