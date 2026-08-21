import { ShieldCheck } from "lucide-react";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CONSOLE_ROLES } from "@/lib/identity";
import { isTestIdentityMode } from "@/lib/environment";

export default async function TestSignInPage({
  searchParams,
}: {
  searchParams: Promise<{ returnTo?: string }>;
}) {
  if (!isTestIdentityMode()) redirect("/auth/login");
  const params = await searchParams;
  const returnTo = safeReturnTo(params.returnTo);

  return (
    <main className="flex min-h-dvh items-center justify-center p-6">
      <Card className="w-full max-w-md">
        <CardHeader>
          <div className="mb-3 flex size-10 items-center justify-center rounded-lg bg-primary/15 text-primary">
            <ShieldCheck aria-hidden="true" />
          </div>
          <h1 className="font-heading text-base font-medium">
            CI identity gateway
          </h1>
          <p className="text-sm text-muted-foreground">
            This deterministic sign-in exists only in test and CI deployments.
          </p>
        </CardHeader>
        <CardContent className="grid gap-2">
          {CONSOLE_ROLES.map((role) => (
            <Button
              key={role}
              className="w-full justify-start"
              variant="outline"
              asChild
            >
              <a
                href={`/test-auth/login?role=${role}&returnTo=${encodeURIComponent(returnTo)}`}
              >
                Continue as {role}
              </a>
            </Button>
          ))}
        </CardContent>
      </Card>
    </main>
  );
}

function safeReturnTo(value?: string): string {
  return value?.startsWith("/") && !value.startsWith("//")
    ? value
    : "/overview";
}
