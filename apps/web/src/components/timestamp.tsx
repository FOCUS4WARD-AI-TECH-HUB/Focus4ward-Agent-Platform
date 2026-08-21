"use client";

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function Timestamp({ value }: { value: string | null }) {
  if (!value) return <span aria-label="Not available">—</span>;
  const display = new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "medium",
  }).format(new Date(value));
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <time
          dateTime={value}
          suppressHydrationWarning
          className="cursor-help font-mono text-xs tabular-nums"
        >
          {display}
        </time>
      </TooltipTrigger>
      <TooltipContent>{new Date(value).toISOString()} UTC</TooltipContent>
    </Tooltip>
  );
}
