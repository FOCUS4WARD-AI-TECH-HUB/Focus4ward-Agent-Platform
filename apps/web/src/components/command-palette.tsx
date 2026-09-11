"use client";

import { Command, Search } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

const destinations = [
  ["Go to Overview", "/overview"],
  ["Go to All Agents", "/agents"],
  ["Go to Runs", "/runs"],
  ["View pending approvals", "/approvals"],
] as const;

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);
  return (
    <div>
      <Button
        variant="outline"
        size="sm"
        onClick={() => setOpen(true)}
        className="hidden gap-2 md:flex"
      >
        <Search className="size-3.5" /> Search{" "}
        <kbd className="rounded bg-muted px-1 font-mono text-[10px]">⌘K</kbd>
      </Button>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-foreground/20 p-4 pt-[18vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-xl border bg-popover p-2 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center gap-2 border-b px-3 py-3 text-sm text-muted-foreground">
              <Command className="size-4" /> Jump to…
            </div>
            <div className="p-1">
              {destinations.map(([label, href]) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="flex rounded-md px-3 py-2.5 text-sm hover:bg-accent"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
