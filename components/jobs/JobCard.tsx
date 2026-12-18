"use client";

import { Calendar, Clock, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { Job } from "@/lib/types";
import { formatPay } from "@/lib/utils";

interface JobCardProps {
  job: Job;
  onOpen: (job: Job) => void;
}

export function JobCard({ job, onOpen }: JobCardProps) {
  return (
    <article
      role="button"
      tabIndex={0}
      onClick={() => onOpen(job)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onOpen(job);
        }
      }}
      className="cursor-pointer rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm transition hover:border-emerald-300 hover:shadow-md"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h3 className="text-base font-semibold text-zinc-900">{job.title}</h3>
        <div className="flex flex-wrap gap-1.5">
          <Badge tone="emerald">{job.category}</Badge>
          {job.isUrgent ? <Badge tone="rose">急徵</Badge> : null}
        </div>
      </div>

      <p className="mt-2 text-lg font-bold text-emerald-700">
        {formatPay(job.payAmount, job.payType)}
      </p>

      <div className="mt-3 space-y-1.5 text-sm text-zinc-600">
        <p className="flex items-center gap-2">
          <MapPin className="h-4 w-4 shrink-0" />
          <span>{job.district}</span>
        </p>
        <p className="flex items-center gap-2">
          <Calendar className="h-4 w-4 shrink-0" />
          <span>{job.workDate}</span>
        </p>
        <p className="flex items-center gap-2">
          <Clock className="h-4 w-4 shrink-0" />
          <span>{job.timeSlot}</span>
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="truncate text-sm text-zinc-500">{job.employerName}</p>
        <Button
          variant="secondary"
          className="shrink-0"
          onClick={(event) => {
            event.stopPropagation();
            onOpen(job);
          }}
        >
          查看詳情
        </Button>
      </div>
    </article>
  );
}
