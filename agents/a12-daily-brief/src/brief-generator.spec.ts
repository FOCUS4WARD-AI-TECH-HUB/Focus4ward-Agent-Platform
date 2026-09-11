import assert from "node:assert/strict";
import { test } from "node:test";
import { BriefGenerator } from "./brief-generator";
import type { BriefSourceData } from "./daily-brief-agent";

const emptySource: BriefSourceData = { assignments: [], actions: [], calendarEvents: [] };

test("reports honestly when the workbook tabs have no rows, instead of inventing metrics", async () => {
  const generator = new BriefGenerator();
  const brief = await generator.generateBrief({ userId: "enock", date: new Date(), format: "markdown", includeRecommendations: true }, emptySource);

  assert.match(brief.summary, /No assignments, actions or calendar events/);
  assert.equal(brief.recommendations?.length ?? 0, 0);
  assert.ok(brief.sections.every((section) => !/CPU|memory|disk/i.test(section.content)));
});

test("summarizes real assignment, action and calendar counts", async () => {
  const generator = new BriefGenerator();
  const source: BriefSourceData = {
    assignments: [
      { assignee: "Enock", task: "Draft proposal", status: "open" },
      { assignee: "Rose", task: "Review contract", status: "blocked" },
      { assignee: "Enock", task: "Send invoice", status: "done" },
    ],
    actions: [
      { action: "Call client", owner: "Enock", status: "open", priority: "high" },
      { action: "File taxes", owner: "John", status: "done", priority: "low" },
    ],
    calendarEvents: [{ event: "Standup", time: "09:00" }],
  };

  const brief = await generator.generateBrief({ userId: "enock", date: new Date(), format: "markdown", includeRecommendations: true }, source);

  assert.match(brief.summary, /2 of 3 assignments are still open/);
  assert.match(brief.summary, /1 high-priority action pending/);
  assert.match(brief.summary, /1 event on today's calendar/);

  const assignmentsSection = brief.sections.find((section) => section.title === "Assignments");
  assert.match(assignmentsSection?.content ?? "", /1 open, 0 in progress, 1 done, 1 blocked/);
  assert.match(assignmentsSection?.content ?? "", /Review contract \(Rose\)/);
  assert.equal(assignmentsSection?.priority, "high");
});

test("recommends unblocking stalled assignments and closing high-priority actions", async () => {
  const generator = new BriefGenerator();
  const source: BriefSourceData = {
    assignments: [{ assignee: "Rose", task: "Sign SOW", status: "blocked" }],
    actions: [{ action: "Escalate outage", owner: "Enock", status: "open", priority: "high" }],
    calendarEvents: [],
  };

  const brief = await generator.generateBrief({ userId: "enock", date: new Date(), format: "markdown", includeRecommendations: true }, source);

  const titles = brief.recommendations?.map((rec) => rec.title) ?? [];
  assert.deepEqual(titles.sort(), ["Close out high-priority actions", "Unblock stalled assignments"]);
});

test("omits recommendations when the caller asks not to include them", async () => {
  const generator = new BriefGenerator();
  const source: BriefSourceData = {
    assignments: [{ assignee: "Rose", task: "Sign SOW", status: "blocked" }],
    actions: [],
    calendarEvents: [],
  };

  const brief = await generator.generateBrief({ userId: "enock", date: new Date(), format: "markdown", includeRecommendations: false }, source);

  assert.equal(brief.recommendations, undefined);
});
