import { AlertCircle, Inbox, WifiOff } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Card, CardContent } from "@/components/ui/card";

export function EmptyState({
  title = "No runs found",
  description = "No operational records match the current scope.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <Card>
      <CardContent className="flex min-h-52 flex-col items-center justify-center text-center">
        <span className="mb-4 flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <Inbox aria-hidden="true" />
        </span>
        <h2 className="font-medium">{title}</h2>
        <p className="mt-1 max-w-md text-sm text-muted-foreground">
          {description}
        </p>
      </CardContent>
    </Card>
  );
}

export function ApiErrorState({
  message,
  requestId,
  offline = false,
}: {
  message: string;
  requestId?: string;
  offline?: boolean;
}) {
  const Icon = offline ? WifiOff : AlertCircle;
  return (
    <Alert variant="destructive" className="max-w-3xl">
      <Icon aria-hidden="true" />
      <AlertTitle>
        {offline ? "Operations API unavailable" : "Unable to load operations"}
      </AlertTitle>
      <AlertDescription>
        {message}
        {requestId && (
          <span className="mt-2 block font-mono text-xs">
            Request {requestId}
          </span>
        )}
      </AlertDescription>
    </Alert>
  );
}
