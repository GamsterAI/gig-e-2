"use client";

import { useCallback, useEffect, useState } from "react";
import { getJobRepository } from "@/lib/repositories/jobRepository";
import type {
  Application,
  ApplicationStatus,
  CreateApplicationInput,
} from "@/lib/types";

export function useApplications() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      const data = await getJobRepository().listAllApplications();
      setApplications(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "載入應徵紀錄失敗");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    void (async () => {
      try {
        const data = await getJobRepository().listAllApplications();
        if (cancelled) return;
        setApplications(data);
        setError(null);
      } catch (err) {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : "載入應徵紀錄失敗");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const createApplication = useCallback(
    async (input: CreateApplicationInput) => {
      const application = await getJobRepository().createApplication(input);
      await refresh();
      return application;
    },
    [refresh],
  );

  const updateApplicationStatus = useCallback(
    async (id: string, status: ApplicationStatus) => {
      await getJobRepository().updateApplicationStatus(id, status);
      await refresh();
    },
    [refresh],
  );

  return {
    applications,
    loading,
    error,
    refresh,
    createApplication,
    updateApplicationStatus,
  };
}
