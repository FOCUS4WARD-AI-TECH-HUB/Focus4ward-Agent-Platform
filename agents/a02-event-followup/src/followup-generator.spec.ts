import assert from "node:assert/strict";
import { test } from "node:test";
import { FollowupGenerator } from "./followup-generator";

test("generates a follow-up draft with the requested segment and CTA", async () => {
  const generator = new FollowupGenerator();
  const result = await generator.generate({
    eventId: "evt-123",
    eventName: "Focus4ward Summit",
    sequenceStep: "reminder",
    registrantCount: 100,
  });

  assert.equal(result.eventId, "evt-123");
  assert.equal(result.sequenceStep, "reminder");
  assert.equal(result.registrantCount, 100);
  assert.match(result.ctaUrl, /evt-123/);
});

test("toEmail renders the segment size and CTA for human review before sending", async () => {
  const generator = new FollowupGenerator();
  const result = await generator.generate({
    eventId: "evt-123",
    eventName: "Focus4ward Summit",
    sequenceStep: "attendance_link",
    registrantCount: 40,
  });

  const email = generator.toEmail(result);
  assert.match(email.subject, /Focus4ward Summit/);
  assert.match(email.subject, /attendance link/);
  assert.match(email.body, /40/);
  assert.match(email.body, /attendance_link/);
});
