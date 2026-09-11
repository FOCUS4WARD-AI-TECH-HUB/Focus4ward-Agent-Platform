import assert from "node:assert/strict";
import { test } from "node:test";
import { assessIncomingLead } from "./inbound-lead";

test("extracts, normalizes, scores, and queues an enterprise email for review", () => {
  const assessment = assessIncomingLead({
    messageId: "mail-123",
    mailbox: "contactus@focus4ward.ai",
    from: "sam@example.com",
    subject: "Enterprise consulting enquiry",
    text: "Name: Sam Example\nCompany: Example Holdings\nEmail: SAM@EXAMPLE.COM\nEmployees: 500\nIndustry: Technology\nRegion: EU\nPhone: +44 20 1234 5678\nWe would like to issue an RFP for a transformation programme.",
    receivedAt: new Date("2026-09-07T10:00:00Z"),
  });

  assert.equal(assessment.lead.email, "sam@example.com");
  assert.equal(assessment.lead.companySize, 500);
  assert.equal(assessment.classification, "ENTERPRISE");
  assert.equal(assessment.score, 100);
  assert.equal(assessment.requiresApproval, true);
  assert.equal(assessment.approvalOwner, "John Smith");
  assert.equal(assessment.notificationRecipient, "Josephine");
  assert.equal(assessment.escalationOwner, "Rose");
});

test("marks incomplete messages invalid instead of inventing lead facts", () => {
  const assessment = assessIncomingLead({
    messageId: "mail-124",
    mailbox: "contactus@focus4ward.ai",
    from: "person@example.com",
    subject: "Hello",
    text: "Company: X",
    receivedAt: new Date(),
  });

  assert.equal(assessment.classification, "INVALID");
  assert.equal(assessment.score, 0);
  assert.ok(assessment.validationErrors.length > 0);
});
