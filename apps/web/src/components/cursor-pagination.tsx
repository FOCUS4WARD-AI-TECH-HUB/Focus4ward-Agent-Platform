"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export function CursorPagination({
  nextHref,
  hasCursor,
}: {
  nextHref?: string;
  hasCursor: boolean;
}) {
  const router = useRouter();
  return (
    <nav
      aria-label="Run pages"
      className="mt-4 flex items-center justify-end gap-2"
    >
      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={!hasCursor}
        onClick={() => router.back()}
      >
        <ChevronLeft /> Previous
      </Button>
      <Button
        variant="outline"
        size="sm"
        disabled={!nextHref}
        asChild={Boolean(nextHref)}
      >
        {nextHref ? (
          <Link href={nextHref}>
            Next <ChevronRight />
          </Link>
        ) : (
          <span>
            Next <ChevronRight />
          </span>
        )}
      </Button>
    </nav>
  );
}
