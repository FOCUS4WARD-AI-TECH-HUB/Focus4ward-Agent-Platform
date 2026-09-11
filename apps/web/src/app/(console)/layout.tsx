import { Activity, ShieldCheck } from "lucide-react";
import type { SystemStatusResponse } from "@f4w/contracts";
import { AiProviderStatus } from "@/components/ai-provider-status";
import { ConsoleNav, MobileConsoleNav } from "@/components/console-nav";
import { ThemeToggle } from "@/components/theme-toggle";
import { UserMenu } from "@/components/user-menu";
import { CommandPalette } from "@/components/command-palette";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { getApiStatus, getSystemStatus } from "@/lib/api-client";
import { deploymentEnvironment } from "@/lib/environment";
import { getConsoleIdentity } from "@/lib/identity";

export default async function ConsoleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [identity, apiStatus, systemStatus] = await Promise.all([
    getConsoleIdentity(),
    getApiStatus(),
    getSystemStatus().catch((): SystemStatusResponse | null => null),
  ]);
  const environment = deploymentEnvironment();
  const logoutHref = identity.testMode ? "/test-auth/logout" : "/auth/logout";

  return (
    <div className="min-h-dvh bg-background">
      <a
        href="#main-content"
        className="fixed start-4 top-3 z-50 -translate-y-20 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <aside className="fixed inset-y-0 start-0 z-30 hidden w-64 border-e bg-sidebar lg:flex lg:flex-col">
        <Brand />
        <Separator />
        <ConsoleNav />
        <div className="mt-auto border-t p-4 text-xs text-muted-foreground">
          <div className="mb-2 flex items-center gap-2 text-foreground">
            <ShieldCheck className="size-4 text-primary" aria-hidden="true" />
            Governed operations
          </div>
          Governed agent control center
        </div>
      </aside>
      <div className="lg:ps-64">
        <header className="sticky top-0 z-20 flex h-16 items-center border-b bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/80 sm:px-6">
          <MobileConsoleNav />
          <div className="ms-3 lg:hidden">
            <Brand compact />
          </div>
          <div className="ms-auto flex items-center gap-1 sm:gap-3">
            <CommandPalette />
            <Badge
              variant="outline"
              className="hidden uppercase sm:inline-flex"
            >
              {environment}
            </Badge>
            <div
              className="hidden items-center gap-2 text-xs text-muted-foreground md:flex"
              aria-label={`API status: ${apiStatus}`}
            >
              <span
                className={`size-2 rounded-full ${
                  apiStatus === "operational"
                    ? "bg-status-success"
                    : "bg-status-danger"
                }`}
              />
              <span className="hidden lg:inline">Live · </span>API {apiStatus}
            </div>
            <AiProviderStatus status={systemStatus} />
            <ThemeToggle />
            <UserMenu
              name={identity.name}
              email={identity.email}
              roles={identity.roles}
              logoutHref={logoutHref}
            />
          </div>
        </header>
        <main id="main-content" tabIndex={-1} className="p-4 sm:p-6 xl:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={
        compact ? "flex items-center gap-2" : "flex h-16 items-center px-5"
      }
    >
      <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm shadow-primary/20">
        <Activity className="size-4" aria-hidden="true" />
      </span>
      <div className="ms-3 leading-tight">
        <div className="text-sm font-semibold tracking-tight">FOCUS4WARD</div>
        {!compact && (
          <div className="text-xs text-muted-foreground">
            Operations Console
          </div>
        )}
      </div>
    </div>
  );
}
