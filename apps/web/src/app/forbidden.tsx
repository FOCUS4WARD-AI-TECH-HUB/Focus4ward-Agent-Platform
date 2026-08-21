import Link from "next/link";
import { ShieldX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Forbidden() {
  return (
    <main className="flex min-h-dvh items-center justify-center p-6">
      <Card className="w-full max-w-lg">
        <CardContent className="py-12 text-center">
          <ShieldX className="mx-auto size-9 text-status-warning" />
          <h1 className="mt-4 text-xl font-semibold">
            Access is not permitted
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Your identity is valid, but your assigned role does not grant access
            to this resource.
          </p>
          <Button className="mt-5" variant="outline" asChild>
            <Link href="/overview">Return to overview</Link>
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
