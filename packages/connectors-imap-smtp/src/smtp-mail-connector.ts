import nodemailer from "nodemailer";
import type {
  Connector,
  ConnectorAction,
  ConnectorConfig,
  ConnectorResult,
} from "@f4w/connector-sdk";

// Each mail-shaped agent in apps/worker/src/agent-configs.ts names its own
// business operation rather than a generic "send_email" — this connector
// doesn't care which one, it just needs to recognize it as a send.
const SUPPORTED_OPERATIONS = [
  "send_email",
  "send_brief",
  "notify_assignment",
  "send_followup",
  "send_digest",
  "notify_reviewer",
  "send_narrative",
  "send_summary",
  "send_drift_report",
  "acknowledge_message",
];

interface MailTransport {
  sendMail(message: {
    from: string;
    to: string;
    subject: string;
    html?: string;
    text?: string;
  }): Promise<{
    messageId: string;
    accepted: unknown[];
    rejected: unknown[];
  }>;
  verify(): Promise<true>;
}

/**
 * Provider-neutral SMTP mail connector. Points at a local dev mail catcher
 * (see deploy/compose/docker-compose.dev.yml) by default; production
 * mailbox provider, identity, and scope decisions remain an open gate — see
 * docs/architecture/specification-conformance.md.
 */
export class SmtpMailConnector implements Connector {
  constructor(
    private readonly transportFactory: (
      config: ConnectorConfig,
    ) => MailTransport = createTransport,
  ) {}

  getName(): string {
    return "smtp-mail";
  }

  getProvider(): string {
    return "smtp";
  }

  validateConfig(config: unknown): { valid: boolean; errors: string[] } {
    const errors: string[] = [];
    if (!config || typeof config !== "object") {
      return { valid: false, errors: ["config must be an object"] };
    }

    const candidate = config as Partial<ConnectorConfig>;
    const host = candidate.config?.host;
    const port = candidate.config?.port;
    const from = candidate.config?.from;

    if (typeof host !== "string" || host.length === 0) {
      errors.push("config.config.host is required");
    }
    if (typeof port !== "number" || !Number.isInteger(port) || port <= 0) {
      errors.push("config.config.port must be a positive integer");
    }
    if (typeof from !== "string" || from.length === 0) {
      errors.push("config.config.from is required");
    }

    return { valid: errors.length === 0, errors };
  }

  async testConnection(
    config: ConnectorConfig,
  ): Promise<{ success: boolean; message: string }> {
    const validation = this.validateConfig(config);
    if (!validation.valid) {
      return { success: false, message: validation.errors.join(", ") };
    }

    try {
      await this.transportFactory(config).verify();
      return { success: true, message: "SMTP connection verified" };
    } catch (error) {
      return { success: false, message: errorMessage(error) };
    }
  }

  async executeAction(
    action: ConnectorAction,
    config: ConnectorConfig,
  ): Promise<ConnectorResult> {
    const start = Date.now();

    if (!SUPPORTED_OPERATIONS.includes(action.operation)) {
      return {
        success: false,
        error: `Unsupported operation: ${action.operation}`,
        executionTime: Date.now() - start,
      };
    }

    const validation = this.validateConfig(config);
    if (!validation.valid) {
      return {
        success: false,
        error: `Invalid connector config: ${validation.errors.join(", ")}`,
        executionTime: Date.now() - start,
      };
    }

    const to =
      typeof action.parameters.to === "string"
        ? action.parameters.to
        : action.target;
    const subject =
      typeof action.parameters.subject === "string"
        ? action.parameters.subject
        : action.operation;
    const html =
      typeof action.parameters.html === "string"
        ? action.parameters.html
        : undefined;
    const text =
      typeof action.parameters.text === "string"
        ? action.parameters.text
        : undefined;

    if (!html && !text) {
      return {
        success: false,
        error: "Action parameters must include an html or text body",
        executionTime: Date.now() - start,
      };
    }

    try {
      const info = await this.transportFactory(config).sendMail({
        from: String(config.config.from),
        to,
        subject,
        html,
        text,
      });

      return {
        success: true,
        data: { messageId: info.messageId },
        providerResponse: {
          accepted: info.accepted,
          rejected: info.rejected,
        },
        executionTime: Date.now() - start,
      };
    } catch (error) {
      return {
        success: false,
        error: errorMessage(error),
        executionTime: Date.now() - start,
      };
    }
  }

  getSupportedOperations(): string[] {
    return [...SUPPORTED_OPERATIONS];
  }

  getActionSchema(operation: string): object {
    if (!SUPPORTED_OPERATIONS.includes(operation)) {
      return {};
    }
    return {
      type: "object",
      required: ["to"],
      properties: {
        to: { type: "string", format: "email" },
        subject: { type: "string" },
        html: { type: "string" },
        text: { type: "string" },
      },
    };
  }

  isIdempotent(): boolean {
    return true;
  }

  getRetryPolicy(): { maxAttempts: number; backoffMs: number } {
    return { maxAttempts: 3, backoffMs: 500 };
  }
}

function createTransport(config: ConnectorConfig): MailTransport {
  const host = String(config.config.host);
  const port = Number(config.config.port);
  const secure = config.config.secure === true;
  const user =
    typeof config.credentials.user === "string"
      ? config.credentials.user
      : undefined;
  const pass =
    typeof config.credentials.pass === "string"
      ? config.credentials.pass
      : undefined;

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: user && pass ? { user, pass } : undefined,
  }) as unknown as MailTransport;
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}
