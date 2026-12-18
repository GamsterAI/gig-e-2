"use client";

import { APPLICATION_STATUS_LABELS } from "@/lib/constants";
import type { ApplicationStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

interface StatusSelectProps {
  value: ApplicationStatus;
  onChange: (status: ApplicationStatus) => void;
  className?: string;
}

const OPTIONS: ApplicationStatus[] = ["pending", "hired", "full"];

export function StatusSelect({ value, onChange, className }: StatusSelectProps) {
  return (
    <select
      value={value}
      onChange={(event) => onChange(event.target.value as ApplicationStatus)}
      className={cn(
        "min-h-11 w-full rounded-xl border border-zinc-300 bg-white px-3 text-sm text-zinc-900",
        "focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200",
        className,
      )}
      aria-label="應徵狀態"
    >
      {OPTIONS.map((option) => (
        <option key={option} value={option}>
          {APPLICATION_STATUS_LABELS[option]}
        </option>
      ))}
    </select>
  );
}
