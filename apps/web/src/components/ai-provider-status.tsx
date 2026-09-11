"use client";

import type { SystemStatusResponse } from "@f4w/contracts";
import { CircleCheck, CircleX } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const PROVIDER_LABEL: Record<string, string> = {
  anthropic: "Anthropic",
  grok: "Grok",
  gemini: "Gemini",
  deepseek: "DeepSeek",
};

export function AiProviderStatus({
  status,
}: {
  status: SystemStatusResponse | null;
}) {
  if (!status) {
    return (
      <div
        className="hidden items-center gap-2 text-xs text-muted-foreground md:flex"
        aria-label="AI provider status unavailable"
      >
        <span className="size-2 rounded-full bg-status-danger" />
        AI status unavailable
      </div>
    );
  }

  const active = status.aiProviders.find((p) => p.isDefault);
  const healthy = Boolean(active?.configured);
  const label =
    PROVIDER_LABEL[status.defaultProvider ?? ""] ?? status.defaultProvider ?? "none";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="hidden h-7 gap-2 px-2 text-xs md:inline-flex"
          aria-label={`AI provider: ${label}, ${healthy ? "configured" : "not configured"}`}
        >
          <span
            className={`size-2 rounded-full ${
              healthy ? "bg-status-success" : "bg-status-danger"
            }`}
          />
          AI: {label}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-72">
        <DropdownMenuLabel className="text-xs font-normal text-muted-foreground">
          AI gateway · agent copy generation
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {status.aiProviders.map((provider) => (
          <DropdownMenuItem
            key={provider.provider}
            disabled
            className="flex items-start justify-between gap-2 opacity-100"
          >
            <div className="flex items-center gap-2">
              {provider.configured ? (
                <CircleCheck
                  className="size-3.5 text-status-success"
                  aria-hidden="true"
                />
              ) : (
                <CircleX
                  className="size-3.5 text-muted-foreground"
                  aria-hidden="true"
                />
              )}
              <span className="text-sm">
                {PROVIDER_LABEL[provider.provider] ?? provider.provider}
              </span>
              {provider.isDefault && (
                <span className="rounded-full bg-primary/10 px-1.5 py-0.5 text-[10px] font-medium text-primary">
                  active
                </span>
              )}
            </div>
            <span className="text-xs text-muted-foreground">
              {provider.model ?? "not configured"}
            </span>
          </DropdownMenuItem>
        ))}
        {status.usage.length > 0 && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuLabel className="text-xs font-normal text-muted-foreground">
              Usage · last {status.window}
            </DropdownMenuLabel>
            {status.usage.map((usage) => (
              <DropdownMenuItem
                key={usage.provider}
                disabled
                className="flex items-center justify-between gap-2 opacity-100"
              >
                <span className="text-sm">
                  {PROVIDER_LABEL[usage.provider] ?? usage.provider}
                </span>
                <span className="text-xs text-muted-foreground">
                  {usage.runs} run{usage.runs === 1 ? "" : "s"} ·{" "}
                  {usage.totalTokens.toLocaleString()} tok · $
                  {usage.totalCost.toFixed(4)}
                </span>
              </DropdownMenuItem>
            ))}
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
