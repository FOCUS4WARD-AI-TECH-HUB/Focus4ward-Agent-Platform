import type { Metadata } from "next";
import { RunListQuerySchema, type RunStatus } from "@f4w/contracts";
import { AutoRefresh } from "@/components/auto-refresh";
import { CursorPagination } from "@/components/cursor-pagination";
import { ApiErrorState, EmptyState } from "@/components/operation-state";
import { PageHeader } from "@/components/page-header";
import { RunTable } from "@/components/run-table";
import { RunsFilters, type RunFilterValues } from "@/components/runs-filters";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ConsoleApiError, getRuns } from "@/lib/api-client";

export const metadata: Metadata = { title: "Runs" };

type SearchParams = Record<string, string | string[] | undefined>;

export default async function RunsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const raw = await searchParams;
  const candidate = singleValueParams(raw);
  const parsed = RunListQuerySchema.safeParse(candidate);
  const filterValues = toFilterValues(candidate);

  if (!parsed.success) {
    return (
      <>
        <PageHeader
          eyebrow="Execution history"
          title="Runs"
          description="Search and inspect workflow executions across the governed runtime."
        />
        <RunsFilters values={filterValues} />
        <Alert variant="destructive" className="mt-6">
          <AlertTitle>Invalid run filters</AlertTitle>
          <AlertDescription>
            {parsed.error.issues[0]?.message ?? "Review the selected filters."}
          </AlertDescription>
        </Alert>
      </>
    );
  }

  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(parsed.data)) {
    if (value !== undefined) query.set(key, String(value));
  }

  const loaded = await loadRuns(query);
  if (loaded.error) {
    return (
      <>
        <PageHeader
          eyebrow="Execution history"
          title="Runs"
          description="Search and inspect workflow executions across the governed runtime."
        />
        <RunsFilters values={filterValues} />
        <div className="mt-6">
          <ApiErrorState
            message={loaded.error.message}
            requestId={loaded.error.requestId}
            offline={loaded.error.statusCode === 503}
          />
        </div>
      </>
    );
  }
  const result = loaded.data;
  const nextParams = new URLSearchParams(query);
  if (result.next_cursor) nextParams.set("cursor", result.next_cursor);
  return (
    <>
      <PageHeader
        eyebrow="Execution history"
        title="Runs"
        description="Search and inspect workflow executions across the governed runtime. Results refresh every 15 seconds while this tab is visible."
        actions={<AutoRefresh />}
      />
      <RunsFilters values={filterValues} />
      <section className="mt-6" aria-label="Run search results">
        <div className="mb-3 flex items-center justify-between text-sm text-muted-foreground">
          <span>
            {result.items.length} run{result.items.length === 1 ? "" : "s"} on
            this page
          </span>
          <span className="font-mono text-xs">Newest first</span>
        </div>
        {result.items.length > 0 ? (
          <>
            <RunTable runs={result.items} />
            <CursorPagination
              nextHref={result.next_cursor ? `/runs?${nextParams}` : undefined}
              hasCursor={Boolean(parsed.data.cursor)}
            />
          </>
        ) : (
          <EmptyState
            title="No matching runs"
            description="Adjust the filters or broaden the selected date range."
          />
        )}
      </section>
    </>
  );
}

async function loadRuns(query: URLSearchParams) {
  try {
    return { data: await getRuns(query), error: null };
  } catch (error) {
    if (!(error instanceof ConsoleApiError)) throw error;
    return { data: null, error };
  }
}

function singleValueParams(raw: SearchParams) {
  const allowed = [
    "limit",
    "state",
    "agent_id",
    "owner",
    "started_from",
    "started_to",
    "correlation_id",
    "cursor",
  ];
  return Object.fromEntries(
    allowed.flatMap((key) => {
      const value = raw[key];
      return typeof value === "string" ? [[key, value]] : [];
    }),
  );
}

function toFilterValues(values: Record<string, string>): RunFilterValues {
  return {
    ...(values.state ? { state: values.state as RunStatus } : {}),
    ...(values.agent_id ? { agent_id: values.agent_id } : {}),
    ...(values.owner ? { owner: values.owner } : {}),
    ...(values.started_from ? { started_from: values.started_from } : {}),
    ...(values.started_to ? { started_to: values.started_to } : {}),
    ...(values.correlation_id ? { correlation_id: values.correlation_id } : {}),
  };
}
