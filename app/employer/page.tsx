"use client";

import { useState, type ReactNode } from "react";
import { ApplicationBoard } from "@/components/employer/ApplicationBoard";
import { EmployerJobForm } from "@/components/employer/EmployerJobForm";
import { useJobs } from "@/hooks/useJobs";
import type { CreateJobInput } from "@/lib/types";
import { cn } from "@/lib/utils";

type EmployerTab = "publish" | "applications";

export default function EmployerPage() {
  const [tab, setTab] = useState<EmployerTab>("publish");
  const { createJob } = useJobs();

  async function handleCreate(input: CreateJobInput) {
    await createJob(input);
  }

  return (
    <div className="space-y-5">
      <section>
        <h1 className="text-2xl font-bold text-zinc-900">雇主中心</h1>
        <p className="mt-1 text-sm text-zinc-600">
          發布零工職缺，並管理應徵者狀態。
        </p>
      </section>

      <div
        className="grid grid-cols-2 gap-1 rounded-2xl border border-zinc-200 bg-zinc-100 p-1"
        role="tablist"
        aria-label="雇主中心分頁"
      >
        <TabButton
          active={tab === "publish"}
          onClick={() => setTab("publish")}
        >
          發布職缺
        </TabButton>
        <TabButton
          active={tab === "applications"}
          onClick={() => setTab("applications")}
        >
          應徵管理
        </TabButton>
      </div>

      {tab === "publish" ? (
        <div className="rounded-2xl border border-zinc-200 bg-white p-4">
          <EmployerJobForm onCreate={handleCreate} />
        </div>
      ) : (
        <ApplicationBoard />
      )}
    </div>
  );
}

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={cn(
        "min-h-11 rounded-xl text-sm font-semibold transition",
        active
          ? "bg-emerald-600 text-white shadow-sm"
          : "text-zinc-600 hover:text-zinc-900",
      )}
    >
      {children}
    </button>
  );
}
