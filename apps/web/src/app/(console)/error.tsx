"use client";

import { AlertTriangle, RotateCw } from "lucide-react";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function ConsoleError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Operations console render failed", error);
  }, [error]);
  return (
    <Card className="max-w-2xl">
      <CardContent className="py-12 text-center">
        <AlertTriangle
          className="mx-auto size-8 text-status-danger"
          aria-hidden="true"
        />
        <h1 className="mt-4 text-xl font-semibold">
          The console could not render this view
        </h1>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
          The failure was contained. Retry the request; if it continues, share
          the reference with Platform Engineering.
        </p>
        {error.digest && (
          <p className="mt-3 font-mono text-xs text-muted-foreground">
            Reference {error.digest}
          </p>
        )}
        <Button className="mt-5" onClick={reset}>
          <RotateCw /> Try again
        </Button>
      </CardContent>
    </Card>
  );
}
