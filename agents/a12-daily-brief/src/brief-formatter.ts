import { BriefContent, BriefContentSchema } from "./daily-brief-agent";
import { z } from "zod";

export class BriefFormatter {
  /**
   * Format brief as markdown
   */
  formatAsMarkdown(brief: BriefContent): string {
    let markdown = `# ${brief.title}\n\n`;
    markdown += `**Date:** ${brief.date.toDateString()}\n`;
    markdown += `**Generated:** ${brief.generatedAt.toISOString()}\n\n`;
    markdown += `## Summary\n\n${brief.summary}\n\n`;

    if (brief.sections.length > 0) {
      markdown += `## Details\n\n`;
      for (const section of brief.sections) {
        const priorityEmoji = this.getPriorityEmoji(section.priority);
        markdown += `### ${priorityEmoji} ${section.title}\n\n${section.content}\n\n`;
      }
    }

    if (brief.trends && brief.trends.length > 0) {
      markdown += `## Trends\n\n`;
      for (const trend of brief.trends) {
        const directionEmoji = this.getDirectionEmoji(trend.direction);
        markdown += `- **${trend.metric}:** ${directionEmoji} ${trend.change}%\n`;
      }
      markdown += "\n";
    }

    if (brief.recommendations && brief.recommendations.length > 0) {
      markdown += `## Recommendations\n\n`;
      for (const rec of brief.recommendations) {
        const priorityEmoji = this.getPriorityEmoji(rec.priority);
        markdown += `- ${priorityEmoji} **${rec.title}:** ${rec.description}\n`;
      }
      markdown += "\n";
    }

    return markdown;
  }

  /**
   * Format brief as HTML
   */
  formatAsHTML(brief: BriefContent): string {
    let html = `<html><head><title>${brief.title}</title></head><body>`;
    html += `<h1>${brief.title}</h1>`;
    html += `<p><strong>Date:</strong> ${brief.date.toDateString()}</p>`;
    html += `<p><strong>Generated:</strong> ${brief.generatedAt.toISOString()}</p>`;
    html += `<h2>Summary</h2>`;
    html += `<p>${brief.summary}</p>`;

    if (brief.sections.length > 0) {
      html += `<h2>Details</h2>`;
      for (const section of brief.sections) {
        html += `<h3>${section.title}</h3>`;
        html += `<p>${section.content}</p>`;
      }
    }

    if (brief.trends && brief.trends.length > 0) {
      html += `<h2>Trends</h2>`;
      html += `<ul>`;
      for (const trend of brief.trends) {
        html += `<li><strong>${trend.metric}:</strong> ${trend.change}% (${trend.direction})</li>`;
      }
      html += `</ul>`;
    }

    if (brief.recommendations && brief.recommendations.length > 0) {
      html += `<h2>Recommendations</h2>`;
      html += `<ul>`;
      for (const rec of brief.recommendations) {
        html += `<li><strong>${rec.title}:</strong> ${rec.description}</li>`;
      }
      html += `</ul>`;
    }

    html += `</body></html>`;
    return html;
  }

  /**
   * Format brief as plain text
   */
  formatAsPlainText(brief: BriefContent): string {
    let text = `${brief.title}\n`;
    text += `${"=".repeat(brief.title.length)}\n\n`;
    text += `Date: ${brief.date.toDateString()}\n`;
    text += `Generated: ${brief.generatedAt.toISOString()}\n\n`;
    text += `SUMMARY\n`;
    text += `${"-".repeat(7)}\n${brief.summary}\n\n`;

    if (brief.sections.length > 0) {
      text += `DETAILS\n`;
      text += `${"-".repeat(7)}\n`;
      for (const section of brief.sections) {
        text += `[${section.priority.toUpperCase()}] ${section.title}\n${section.content}\n\n`;
      }
    }

    if (brief.trends && brief.trends.length > 0) {
      text += `TRENDS\n`;
      text += `${"-".repeat(6)}\n`;
      for (const trend of brief.trends) {
        text += `- ${trend.metric}: ${trend.change}% (${trend.direction})\n`;
      }
      text += "\n";
    }

    if (brief.recommendations && brief.recommendations.length > 0) {
      text += `RECOMMENDATIONS\n`;
      text += `${"-".repeat(15)}\n`;
      for (const rec of brief.recommendations) {
        text += `- [${rec.priority.toUpperCase()}] ${rec.title}: ${rec.description}\n`;
      }
      text += "\n";
    }

    return text;
  }

  /**
   * Format brief based on specified format
   */
  formatBrief(brief: BriefContent): string {
    switch (brief.format) {
      case "markdown":
        return this.formatAsMarkdown(brief);
      case "html":
        return this.formatAsHTML(brief);
      case "plain":
        return this.formatAsPlainText(brief);
      default:
        return this.formatAsMarkdown(brief);
    }
  }

  /**
   * Get emoji for priority level
   */
  private getPriorityEmoji(priority: "high" | "medium" | "low"): string {
    switch (priority) {
      case "high":
        return "🔴";
      case "medium":
        return "🟡";
      case "low":
        return "🟢";
    }
  }

  /**
   * Get emoji for trend direction
   */
  private getDirectionEmoji(direction: "up" | "down" | "stable"): string {
    switch (direction) {
      case "up":
        return "📈";
      case "down":
        return "📉";
      case "stable":
        return "➡️";
    }
  }

  /**
   * Validate brief content
   */
  validateBrief(brief: unknown): { valid: boolean; errors: string[] } {
    try {
      BriefContentSchema.parse(brief);
      return { valid: true, errors: [] };
    } catch (error) {
      if (error instanceof z.ZodError) {
        return {
          valid: false,
          errors: error.issues.map(e => `${e.path.join('.')}: ${e.message}`),
        };
      }
      return { valid: false, errors: ["Unknown validation error"] };
    }
  }
}
