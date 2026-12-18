"use client";

import { useMemo, useState } from "react";
import { JobCard } from "@/components/jobs/JobCard";
import { JobDetailModal } from "@/components/jobs/JobDetailModal";
import { JobFilters } from "@/components/jobs/JobFilters";
import { EmptyState } from "@/components/ui/EmptyState";
import { useApplications } from "@/hooks/useApplications";
import { useJobs } from "@/hooks/useJobs";
import type {
  CategoryFilter,
  CreateApplicationInput,
  DistrictFilter,
  Job,
  SalaryFilter,
} from "@/lib/types";
import { filterJobs } from "@/lib/utils";

export function JobList() {
  const { jobs, loading, error } = useJobs();
  const { createApplication } = useApplications();

  const [search, setSearch] = useState("");
  const [district, setDistrict] = useState<DistrictFilter>("全部");
  const [category, setCategory] = useState<CategoryFilter>("全部");
  const [salary, setSalary] = useState<SalaryFilter>("全部");
  const [urgentOnly, setUrgentOnly] = useState(false);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  const filteredJobs = useMemo(
    () =>
      filterJobs(jobs, {
        search,
        district,
        category,
        salary,
        urgentOnly,
      }),
    [jobs, search, district, category, salary, urgentOnly],
  );

  async function handleApply(input: CreateApplicationInput) {
    await createApplication(input);
  }

  return (
    <div className="space-y-5">
      <JobFilters
        search={search}
        onSearchChange={setSearch}
        district={district}
        onDistrictChange={setDistrict}
        category={category}
        onCategoryChange={setCategory}
        salary={salary}
        onSalaryChange={setSalary}
        urgentOnly={urgentOnly}
        onUrgentOnlyChange={setUrgentOnly}
      />

      <p className="text-sm text-zinc-600">
        共找到{" "}
        <span className="font-semibold text-zinc-900">{filteredJobs.length}</span>{" "}
        個職缺
      </p>

      {loading ? (
        <p className="rounded-2xl border border-zinc-200 bg-white px-4 py-8 text-center text-sm text-zinc-500">
          載入職缺中…
        </p>
      ) : null}

      {error ? (
        <p className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </p>
      ) : null}

      {!loading && filteredJobs.length === 0 ? (
        <EmptyState
          title="暫時沒有符合條件的職缺"
          description="請嘗試調整搜尋關鍵字或篩選條件。"
        />
      ) : (
        <div className="space-y-3">
          {filteredJobs.map((job) => (
            <JobCard key={job.id} job={job} onOpen={setSelectedJob} />
          ))}
        </div>
      )}

      <JobDetailModal
        job={selectedJob}
        open={Boolean(selectedJob)}
        onClose={() => setSelectedJob(null)}
        onApply={handleApply}
      />
    </div>
  );
}
