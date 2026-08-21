"use client";

import { RefreshCw } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useTransition } from "react";
import { Button } from "@/components/ui/button";

export function AutoRefresh({ intervalMs = 15_000 }: { intervalMs?: number }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const refresh = useCallback(
    () =>
      startTransition(() => {
        router.refresh();
      }),
    [router],
  );

  useEffect(() => {
    const interval = window.setInterval(() => {
      if (document.visibilityState === "visible") refresh();
    }, intervalMs);
    return () => window.clearInterval(interval);
  }, [intervalMs, refresh]);

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={refresh}
      disabled={isPending}
      title="Refresh operational data"
    >
      <RefreshCw className={isPending ? "animate-spin" : undefined} />
      Refresh
    </Button>
  );
}
