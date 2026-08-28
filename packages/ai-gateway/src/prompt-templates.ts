import { z } from "zod";

export const PromptTemplateSchema = z.object({
  name: z.string().min(1).max(255),
  version: z.string().min(1),
  description: z.string().min(1).max(1000),
  systemPrompt: z.string().min(1),
  userPromptTemplate: z.string().min(1),
  variables: z.array(z.object({
    name: z.string().min(1),
    description: z.string().min(1).max(500),
    required: z.boolean().default(true),
    type: z.enum(["string", "number", "boolean", "array", "object"]),
  })),
});

export type PromptTemplate = z.infer<typeof PromptTemplateSchema>;

export class PromptTemplateService {
  private templates: Map<string, PromptTemplate> = new Map();

  /**
   * Register a prompt template
   */
  registerTemplate(template: PromptTemplate): void {
    const validated = PromptTemplateSchema.parse(template);
    this.templates.set(`${validated.name}:${validated.version}`, validated);
  }

  /**
   * Get a specific template
   */
  getTemplate(name: string, version?: string): PromptTemplate | undefined {
    if (version) {
      return this.templates.get(`${name}:${version}`);
    }
    
    // Get latest version
    const keys = Array.from(this.templates.keys())
      .filter(key => key.startsWith(`${name}:`))
      .sort()
      .reverse();
    
    if (keys.length === 0) return undefined;

    return this.templates.get(keys[0]!);
  }

  /**
   * Format a prompt template with variables
   */
  formatTemplate(template: PromptTemplate, variables: Record<string, unknown>): string {
    let userPrompt = template.userPromptTemplate;
    
    for (const variable of template.variables) {
      const value = variables[variable.name];
      
      if (value === undefined && variable.required) {
        throw new Error(`Required variable ${variable.name} not provided`);
      }
      
      const placeholder = `{{${variable.name}}}`;
      userPrompt = userPrompt.replace(new RegExp(placeholder, 'g'), String(value ?? ''));
    }
    
    return `${template.systemPrompt}\n\n${userPrompt}`;
  }

  /**
   * Validate variables against template requirements
   */
  validateVariables(template: PromptTemplate, variables: Record<string, unknown>): { valid: boolean; errors: string[] } {
    const errors: string[] = [];
    
    for (const variable of template.variables) {
      if (variable.required && !(variable.name in variables)) {
        errors.push(`Required variable ${variable.name} not provided`);
      }
      
      if (variable.name in variables) {
        const value = variables[variable.name];
        
        // Type validation
        switch (variable.type) {
          case "string":
            if (typeof value !== "string") {
              errors.push(`Variable ${variable.name} must be a string`);
            }
            break;
          case "number":
            if (typeof value !== "number") {
              errors.push(`Variable ${variable.name} must be a number`);
            }
            break;
          case "boolean":
            if (typeof value !== "boolean") {
              errors.push(`Variable ${variable.name} must be a boolean`);
            }
            break;
          case "array":
            if (!Array.isArray(value)) {
              errors.push(`Variable ${variable.name} must be an array`);
            }
            break;
          case "object":
            if (typeof value !== "object" || value === null || Array.isArray(value)) {
              errors.push(`Variable ${variable.name} must be an object`);
            }
            break;
        }
      }
    }
    
    return {
      valid: errors.length === 0,
      errors,
    };
  }

  /**
   * List all available templates
   */
  listTemplates(): Array<{ name: string; version: string; description: string }> {
    return Array.from(this.templates.values()).map(template => ({
      name: template.name,
      version: template.version,
      description: template.description,
    }));
  }
}

// Built-in templates
export const builtInTemplates: PromptTemplate[] = [
  {
    name: "agent-reasoning",
    version: "1.0",
    description: "Standard template for agent reasoning and decision making",
    systemPrompt: "You are a helpful AI assistant that processes information and makes decisions based on the provided context.",
    userPromptTemplate: "Context: {{context}}\n\nTask: {{task}}\n\nPlease analyze the situation and provide your response.",
    variables: [
      { name: "context", description: "The context information for the agent", required: true, type: "string" },
      { name: "task", description: "The specific task for the agent to perform", required: true, type: "string" },
    ],
  },
  {
    name: "data-analysis",
    version: "1.0",
    description: "Template for data analysis and interpretation",
    systemPrompt: "You are a data analyst assistant. You analyze data, identify patterns, and provide insights.",
    userPromptTemplate: "Data: {{data}}\n\nAnalysis Request: {{request}}\n\nPlease analyze the data and provide your findings.",
    variables: [
      { name: "data", description: "The data to be analyzed", required: true, type: "string" },
      { name: "request", description: "The specific analysis request", required: true, type: "string" },
    ],
  },
  {
    name: "code-generation",
    version: "1.0",
    description: "Template for code generation and assistance",
    systemPrompt: "You are a coding assistant. You generate clean, well-documented code following best practices.",
    userPromptTemplate: "Language: {{language}}\n\nRequirements: {{requirements}}\n\nPlease generate the code that meets these requirements.",
    variables: [
      { name: "language", description: "The programming language", required: true, type: "string" },
      { name: "requirements", description: "The code requirements", required: true, type: "string" },
    ],
  },
];
