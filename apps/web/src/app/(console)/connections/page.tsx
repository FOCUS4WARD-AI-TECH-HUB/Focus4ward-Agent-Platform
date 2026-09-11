import type { Metadata } from "next";
import { ExternalLink, FolderOpen, Video } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = { title: "Connections" };

const providers = [
  {
    id: "google-drive",
    name: "Google Drive",
    detail: "Read files, folder metadata, and approved source material. No upload, sharing, or deletion permissions are requested.",
    Icon: FolderOpen,
  },
  {
    id: "zoom",
    name: "Zoom",
    detail: "Read cloud recordings and transcripts. No meeting, participant, or account changes are requested.",
    Icon: Video,
  },
] as const;

export default function ConnectionsPage() {
  return (
    <>
      <PageHeader eyebrow="Connector access" title="Connections" description="Authorize the least access needed for agents to read approved source material." />
      <div className="grid max-w-4xl gap-4 md:grid-cols-2">
        {providers.map(({ id, name, detail, Icon }) => (
          <Card key={id} className="surface-card">
            <CardContent className="pt-6">
              <Icon className="mb-4 size-7 text-primary" aria-hidden="true" />
              <div className="flex items-center justify-between gap-3"><h2 className="font-semibold">{name}</h2><Badge variant="outline">Read-only</Badge></div>
              <p className="mt-2 min-h-16 text-sm text-muted-foreground">{detail}</p>
              <Button asChild className="mt-5 w-full"><a href={`/api/connections/${id}/authorize`}><ExternalLink className="size-4" />Connect {name}</a></Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
}
