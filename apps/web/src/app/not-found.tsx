import Link from "next/link";
import { FileQuestion } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh items-center justify-center p-6">
      <Card className="w-full max-w-lg">
        <CardContent className="py-12 text-center">
          <FileQuestion className="mx-auto size-9 text-muted-foreground" />
          <h1 className="mt-4 text-xl font-semibold">
            Operational record not found
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            The URL may be invalid, or the record is no longer available in this
            environment.
          </p>
          <Button className="mt-5" asChild>
            <Link href="/runs">Return to runs</Link>
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
