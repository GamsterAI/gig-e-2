"use client";

import { useMemo } from "react";
import { ApplicationRow } from "@/components/employer/ApplicationRow";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { useApplications } from "@/hooks/useApplications";
import { useJobs } from "@/hooks/useJobs";
import { JOB_STATUS_LABELS } from "@/lib/constants";
import type { ApplicationStatus, Job } from "@/lib/types";
import { formatPay } from "@/lib/utils";

export function ApplicationBoard() {
  const { jobs, loading: jobsLoading } = useJobs();
  const {
    applications,
    loading: appsLoading,
    updateApplicationStatus,
  } = useApplications();

  const grouped = useMemo(() => {
    const byJob = new Map<string, { job: Job; apps: typeof applications }>();

    for (const job of jobs) {
      byJob.set(job.id, { job, apps: [] });
    }

    for (const app of applications) {
      const existing = byJob.get(app.jobId);
      if (existing) {
        existing.apps.push(app);
      }
    }

    return Array.from(byJob.values())
      .filter((group) => group.apps.length > 0)
      .sort(
        (a, b) =>
          new Date(b.job.createdAt).getTime() -
          new Date(a.job.createdAt).getTime(),
      );
  }, [jobs, applications]);

  async function handleStatusChange(id: string, status: ApplicationStatus) {
    await updateApplicationStatus(id, status);
  }

  const loading = jobsLoading || appsLoading;

  if (loading) {
    return (
      <p className="rounded-2xl border border-zinc-200 bg-white px-4 py-8 text-center text-sm text-zinc-500">
        載入應徵紀錄中…
      </p>
    );
  }

  if (grouped.length === 0) {
    return (
      <EmptyState
        title="暫時未有應徵者"
        description="發布職缺後，應徵紀錄會顯示在這裡。"
      />
    );
  }

  return (
    <div className="space-y-4">
      {grouped.map(({ job, apps }) => (
        <section
          key={job.id}
          className="rounded-2xl border border-zinc-200 bg-white p-4"
        >
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h3 className="text-base font-semibold text-zinc-900">
                {job.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-emerald-700">
                {formatPay(job.payAmount, job.payType)}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone={job.status === "filled" ? "rose" : "sky"}>
                {JOB_STATUS_LABELS[job.status]}
              </Badge>
              <Badge tone="neutral">應徵 {apps.length} 人</Badge>
            </div>
          </div>

          <div className="mt-4 space-y-3">
            {apps.map((application) => (
              <ApplicationRow
                key={application.id}
                application={application}
                onStatusChange={handleStatusChange}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
