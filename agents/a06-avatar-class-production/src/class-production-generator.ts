import {
  ClassProductionRequest,
  ClassProductionResult,
  ComponentStatus,
  AvatarClassProductionAgentDefinition,
} from "./avatar-class-production-agent";

/**
 * Advances the class-production component checklist. Never marks a class
 * "QA Approved" or publication-ready by itself — that requires human
 * approval per the agent's autonomy boundary; this only reports draft
 * status. In production this would call the approved avatar/video render
 * provider; for now it returns mock data, matching the maturity of the
 * other agents in this repo.
 */
export class ClassProductionGenerator {
  async generate(request: ClassProductionRequest): Promise<ClassProductionResult> {
    if (!request.productionReady || !request.approvedCurriculumVersion) {
      return {
        classId: request.classId,
        className: request.className,
        components: [],
        publicationReady: false,
        blockedReason: "Class is not marked production-ready with an approved curriculum version",
        generatedAt: new Date(),
      };
    }
    const components: ComponentStatus[] =
      AvatarClassProductionAgentDefinition.config.components.map((component, index) =>
        this.statusFor(component, index),
      );

    return {
      classId: request.classId,
      className: request.className,
      components,
      publicationReady: false,
      blockedReason: "Human QA and publication approval remain required",
      generatedAt: new Date(),
    };
  }

  private statusFor(component: string, index: number): ComponentStatus {
    const status: ComponentStatus["status"] =
      index === 0 ? "draft_ready" : index < 3 ? "in_progress" : "pending";
    return { component, status };
  }

  toEmail(result: ClassProductionResult): { subject: string; body: string } {
    const subject = `${result.className}: production status update`;
    const rows = result.components
      .map((component) => `<li><strong>${component.component}:</strong> ${component.status}</li>`)
      .join("");
    const body = `<h1>${result.className} — component status</h1><ul>${rows}</ul>`;
    return { subject, body };
  }
}
