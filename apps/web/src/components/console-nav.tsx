"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, Bot, Cable, CheckSquare, ListTree, Menu } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const navigation = [
  { href: "/overview", label: "Overview", icon: Activity },
  { href: "/agents", label: "All agents", icon: Bot },
  { href: "/connections", label: "Connections", icon: Cable },
  { href: "/runs", label: "Runs", icon: ListTree },
  { href: "/approvals", label: "Approvals", icon: CheckSquare },
] as const;

export function ConsoleNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Primary" className="flex flex-1 flex-col gap-1 p-3">
      {navigation.map((item) => {
        const active =
          pathname === item.href ||
          (item.href === "/runs" && pathname.startsWith("/runs/"));
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              active && "bg-sidebar-accent text-sidebar-accent-foreground",
            )}
          >
            <Icon className="size-4" aria-hidden="true" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function MobileConsoleNav() {
  const [open, setOpen] = useState(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          aria-label="Open navigation"
        >
          <Menu />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-72 p-3">
        <SheetTitle className="px-3 py-4 text-start text-sm tracking-wide">
          FOCUS4WARD · Operations
        </SheetTitle>
        <ConsoleNav onNavigate={() => setOpen(false)} />
      </SheetContent>
    </Sheet>
  );
}
