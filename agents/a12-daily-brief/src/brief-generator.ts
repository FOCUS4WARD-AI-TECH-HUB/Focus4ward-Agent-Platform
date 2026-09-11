import { randomUUID } from "node:crypto";
import {
  ActionRow,
  AssignmentRow,
  BriefContent,
  BriefRequest,
  BriefSourceData,
  CalendarEventRow,
} from "./daily-brief-agent";

/**
 * Builds the daily brief entirely from the DAILY_ASSIGNMENTS, DAILY_ACTIONS
 * and CALENDAR_LIVE rows the caller already read through the real
 * WorkbookConnector (see apps/worker/src/agent-configs.ts). This class does
 * no fetching and holds no fallback data of its own — an empty
 * BriefSourceData produces an honest "nothing to report" brief, not a
 * fabricated one. It previously invented CPU/memory/run-count numbers from
 * nothing; that path has been removed entirely, not just disabled.
 */
export class BriefGenerator {
  async generateBrief(request: BriefRequest, source: BriefSourceData): Promise<BriefContent> {
    const briefId = request.briefId || randomUUID();
    const date = request.date || new Date();

    const summary = this.summarize(source);
    const sections = this.buildSections(source);
    const recommendations = request.includeRecommendations ? this.recommend(source) : undefined;

    return {
      briefId,
      userId: request.userId,
      date,
      title: `Daily Brief for ${date.toDateString()}`,
      summary,
      sections,
      recommendations,
      generatedAt: new Date(),
      format: request.format,
    };
  }

  private summarize(source: BriefSourceData): string {
    if (source.assignments.length === 0 && source.actions.length === 0 && source.calendarEvents.length === 0) {
      return "No assignments, actions or calendar events were found in the workbook for today.";
    }

    const parts: string[] = [];
    const openAssignments = source.assignments.filter((row) => row.status !== "done");
    if (source.assignments.length > 0) {
      parts.push(`${openAssignments.length} of ${source.assignments.length} assignments are still open`);
    }

    const openHighPriorityActions = source.actions.filter((row) => row.priority === "high" && row.status !== "done");
    if (source.actions.length > 0) {
      parts.push(`${openHighPriorityActions.length} high-priority action${openHighPriorityActions.length === 1 ? "" : "s"} pending`);
    }

    if (source.calendarEvents.length > 0) {
      parts.push(`${source.calendarEvents.length} event${source.calendarEvents.length === 1 ? "" : "s"} on today's calendar`);
    }

    return `${parts.join(", ")}.`;
  }

  private buildSections(source: BriefSourceData): Array<{ title: string; content: string; priority: "high" | "medium" | "low" }> {
    const sections: Array<{ title: string; content: string; priority: "high" | "medium" | "low" }> = [];

    sections.push({
      title: "Assignments",
      content: source.assignments.length === 0 ? "No assignments in DAILY_ASSIGNMENTS." : this.describeAssignments(source.assignments),
      priority: source.assignments.some((row) => row.status === "blocked") ? "high" : "medium",
    });

    sections.push({
      title: "Actions",
      content: source.actions.length === 0 ? "No actions in DAILY_ACTIONS." : this.describeActions(source.actions),
      priority: source.actions.some((row) => row.priority === "high" && row.status !== "done") ? "high" : "medium",
    });

    sections.push({
      title: "Calendar",
      content: source.calendarEvents.length === 0 ? "No events in CALENDAR_LIVE." : this.describeCalendar(source.calendarEvents),
      priority: "low",
    });

    return sections;
  }

  private describeAssignments(rows: AssignmentRow[]): string {
    const byStatus = this.countByStatus(rows);
    const blocked = rows.filter((row) => row.status === "blocked");
    const lines = [
      `${byStatus.open ?? 0} open, ${byStatus.in_progress ?? 0} in progress, ${byStatus.done ?? 0} done, ${byStatus.blocked ?? 0} blocked.`,
    ];
    if (blocked.length > 0) {
      lines.push(`Blocked: ${blocked.map((row) => `${row.task} (${row.assignee})`).join("; ")}.`);
    }
    return lines.join(" ");
  }

  private describeActions(rows: ActionRow[]): string {
    const openHigh = rows.filter((row) => row.priority === "high" && row.status !== "done");
    const byStatus = this.countByStatus(rows);
    const lines = [
      `${byStatus.open ?? 0} open, ${byStatus.in_progress ?? 0} in progress, ${byStatus.done ?? 0} done.`,
    ];
    if (openHigh.length > 0) {
      lines.push(`High priority and still open: ${openHigh.map((row) => `${row.action} (${row.owner})`).join("; ")}.`);
    }
    return lines.join(" ");
  }

  private describeCalendar(rows: CalendarEventRow[]): string {
    return rows.map((row) => `${row.time} — ${row.event}${row.attendees ? ` (${row.attendees})` : ""}`).join("; ");
  }

  private countByStatus(rows: Array<{ status: string }>): Record<string, number> {
    const counts: Record<string, number> = {};
    for (const row of rows) {
      counts[row.status] = (counts[row.status] ?? 0) + 1;
    }
    return counts;
  }

  private recommend(source: BriefSourceData): Array<{ title: string; description: string; priority: "high" | "medium" | "low" }> {
    const recommendations: Array<{ title: string; description: string; priority: "high" | "medium" | "low" }> = [];

    const blocked = source.assignments.filter((row) => row.status === "blocked");
    if (blocked.length > 0) {
      recommendations.push({
        title: "Unblock stalled assignments",
        description: `${blocked.length} assignment${blocked.length === 1 ? " is" : "s are"} marked blocked in DAILY_ASSIGNMENTS: ${blocked.map((row) => row.task).join("; ")}.`,
        priority: "high",
      });
    }

    const openHighActions = source.actions.filter((row) => row.priority === "high" && row.status !== "done");
    if (openHighActions.length > 0) {
      recommendations.push({
        title: "Close out high-priority actions",
        description: `${openHighActions.length} high-priority action${openHighActions.length === 1 ? "" : "s"} still open: ${openHighActions.map((row) => row.action).join("; ")}.`,
        priority: "high",
      });
    }

    return recommendations;
  }
}
