"use client";

import type { ReactNode } from "react";
import {
  CATEGORY_FILTERS,
  DISTRICT_FILTERS,
  SALARY_FILTERS,
} from "@/lib/constants";
import type {
  CategoryFilter,
  DistrictFilter,
  SalaryFilter,
} from "@/lib/types";
import { cn } from "@/lib/utils";

interface JobFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  district: DistrictFilter;
  onDistrictChange: (value: DistrictFilter) => void;
  category: CategoryFilter;
  onCategoryChange: (value: CategoryFilter) => void;
  salary: SalaryFilter;
  onSalaryChange: (value: SalaryFilter) => void;
  urgentOnly: boolean;
  onUrgentOnlyChange: (value: boolean) => void;
}

function ChipRow({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
        {label}
      </p>
      <div className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {children}
      </div>
    </div>
  );
}

function Chip({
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
      onClick={onClick}
      className={cn(
        "shrink-0 rounded-full border px-3 py-2 text-sm font-medium transition",
        active
          ? "border-emerald-600 bg-emerald-600 text-white"
          : "border-zinc-300 bg-white text-zinc-700 hover:border-emerald-400",
      )}
    >
      {children}
    </button>
  );
}

export function JobFilters({
  search,
  onSearchChange,
  district,
  onDistrictChange,
  category,
  onCategoryChange,
  salary,
  onSalaryChange,
  urgentOnly,
  onUrgentOnlyChange,
}: JobFiltersProps) {
  return (
    <div className="space-y-4">
      <label className="block">
        <span className="sr-only">搜尋職缺</span>
        <input
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="搜尋職缺、地點或工作類型"
          className="min-h-11 w-full rounded-2xl border border-zinc-300 bg-white px-4 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
        />
      </label>

      <ChipRow label="地區">
        {DISTRICT_FILTERS.map((item) => (
          <Chip
            key={item}
            active={district === item}
            onClick={() => onDistrictChange(item)}
          >
            {item}
          </Chip>
        ))}
      </ChipRow>

      <ChipRow label="工作類型">
        {CATEGORY_FILTERS.map((item) => (
          <Chip
            key={item}
            active={category === item}
            onClick={() => onCategoryChange(item)}
          >
            {item}
          </Chip>
        ))}
      </ChipRow>

      <ChipRow label="薪資範圍">
        {SALARY_FILTERS.map((item) => (
          <Chip
            key={item}
            active={salary === item}
            onClick={() => onSalaryChange(item)}
          >
            {item}
          </Chip>
        ))}
      </ChipRow>

      <ChipRow label="快速篩選">
        <Chip active={urgentOnly} onClick={() => onUrgentOnlyChange(!urgentOnly)}>
          只看急徵
        </Chip>
      </ChipRow>
    </div>
  );
}
