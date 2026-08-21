import { LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Unauthorized() {
  return (
    <main className="flex min-h-dvh items-center justify-center p-6">
      <Card className="w-full max-w-lg">
        <CardContent className="py-12 text-center">
          <LogIn className="mx-auto size-9 text-muted-foreground" />
          <h1 className="mt-4 text-xl font-semibold">
            Authentication required
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Sign in through Focus4ward&apos;s identity provider to continue.
          </p>
          <Button className="mt-5" asChild>
            <a href="/auth/login">Sign in</a>
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
