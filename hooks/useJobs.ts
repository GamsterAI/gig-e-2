"use client";

import { useCallback, useEffect, useState } from "react";
import { getJobRepository } from "@/lib/repositories/jobRepository";
import type { CreateJobInput, Job, JobStatus } from "@/lib/types";

export function useJobs() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      const data = await getJobRepository().listJobs();
      setJobs(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "載入職缺失敗");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    void (async () => {
      try {
        const data = await getJobRepository().listJobs();
        if (cancelled) return;
        setJobs(data);
        setError(null);
      } catch (err) {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : "載入職缺失敗");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const createJob = useCallback(
    async (input: CreateJobInput) => {
      const job = await getJobRepository().createJob(input);
      await refresh();
      return job;
    },
    [refresh],
  );

  const updateJobStatus = useCallback(
    async (id: string, status: JobStatus) => {
      await getJobRepository().updateJobStatus(id, status);
      await refresh();
    },
    [refresh],
  );

  return { jobs, loading, error, refresh, createJob, updateJobStatus };
}
