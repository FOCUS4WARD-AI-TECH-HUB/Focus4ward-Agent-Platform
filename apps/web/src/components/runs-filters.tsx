"use client";

import { Filter, RotateCcw, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { RUN_STATUSES, type RunStatus } from "@f4w/contracts";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RUN_STATE_LABELS } from "@/lib/presentation";

export interface RunFilterValues {
  state?: RunStatus;
  agent_id?: string;
  owner?: string;
  started_from?: string;
  started_to?: string;
  correlation_id?: string;
}

export function RunsFilters({ values }: { values: RunFilterValues }) {
  const router = useRouter();
  const [state, setState] = useState(values.state ?? "all");
  const [agentId, setAgentId] = useState(values.agent_id ?? "");
  const [owner, setOwner] = useState(values.owner ?? "");
  const [startedFrom, setStartedFrom] = useState(
    toLocalInput(values.started_from),
  );
  const [startedTo, setStartedTo] = useState(toLocalInput(values.started_to));
  const [correlationId, setCorrelationId] = useState(
    values.correlation_id ?? "",
  );

  function applyFilters(event: React.FormEvent) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (state !== "all") params.set("state", state);
    if (agentId.trim()) params.set("agent_id", agentId.trim());
    if (owner.trim()) params.set("owner", owner.trim());
    if (startedFrom)
      params.set("started_from", new Date(startedFrom).toISOString());
    if (startedTo) params.set("started_to", new Date(startedTo).toISOString());
    if (correlationId.trim())
      params.set("correlation_id", correlationId.trim());
    router.push(params.size > 0 ? `/runs?${params}` : "/runs");
  }

  function clearFilters() {
    setState("all");
    setAgentId("");
    setOwner("");
    setStartedFrom("");
    setStartedTo("");
    setCorrelationId("");
    router.push("/runs");
  }

  return (
    <Card>
      <CardContent className="pt-5">
        <form
          onSubmit={applyFilters}
          className="grid gap-4 md:grid-cols-2 xl:grid-cols-6"
        >
          <div className="space-y-1.5">
            <Label htmlFor="run-state">State</Label>
            <Select value={state} onValueChange={setState}>
              <SelectTrigger id="run-state" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All states</SelectItem>
                {RUN_STATUSES.map((item) => (
                  <SelectItem key={item} value={item}>
                    {RUN_STATE_LABELS[item]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <FilterInput
            id="agent-id"
            label="Agent ID"
            value={agentId}
            onChange={setAgentId}
            placeholder="agent.identifier"
          />
          <FilterInput
            id="owner"
            label="Owner"
            value={owner}
            onChange={setOwner}
            placeholder="platform-engineering"
          />
          <div className="space-y-1.5">
            <Label htmlFor="started-from">Started from</Label>
            <Input
              id="started-from"
              type="datetime-local"
              value={startedFrom}
              onChange={(event) => setStartedFrom(event.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="started-to">Started to</Label>
            <Input
              id="started-to"
              type="datetime-local"
              value={startedTo}
              onChange={(event) => setStartedTo(event.target.value)}
            />
          </div>
          <FilterInput
            id="correlation-id"
            label="Correlation ID"
            value={correlationId}
            onChange={setCorrelationId}
            placeholder="Exact match"
          />
          <div className="flex items-center gap-2 md:col-span-2 xl:col-span-6">
            <Button type="submit">
              <Search /> Apply filters
            </Button>
            <Button type="button" variant="ghost" onClick={clearFilters}>
              <RotateCcw /> Reset
            </Button>
            <span className="ms-auto hidden items-center gap-1 text-xs text-muted-foreground sm:flex">
              <Filter className="size-3" /> Exact filters
            </span>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

function FilterInput({
  id,
  label,
  value,
  onChange,
  placeholder,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}

function toLocalInput(value?: string) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const offset = date.getTimezoneOffset() * 60_000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 16);
}
