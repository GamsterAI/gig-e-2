import type {
  CategoryFilter,
  DistrictFilter,
  Job,
  PayType,
  SalaryFilter,
} from "./types";
import { PAY_TYPE_LABELS } from "./constants";

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function createId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function formatPay(amount: number, payType: PayType): string {
  const unit = payType === "hourly" ? "小時" : "日";
  return `$${amount} / ${unit}`;
}

export function formatPayType(payType: PayType): string {
  return PAY_TYPE_LABELS[payType];
}

export function matchesSalaryFilter(job: Job, filter: SalaryFilter): boolean {
  if (filter === "全部") return true;
  const amount = job.payAmount;
  switch (filter) {
    case "$50 以下":
      return amount < 50;
    case "$50–$80":
      return amount >= 50 && amount <= 80;
    case "$80–$120":
      return amount > 80 && amount <= 120;
    case "$120 以上":
      return amount > 120;
    default:
      return true;
  }
}

export function filterJobs(
  jobs: Job[],
  options: {
    search: string;
    district: DistrictFilter;
    category: CategoryFilter;
    salary: SalaryFilter;
    urgentOnly: boolean;
  },
): Job[] {
  const keyword = options.search.trim().toLowerCase();

  return jobs
    .filter((job) => {
      if (options.urgentOnly && !job.isUrgent) return false;
      if (options.district !== "全部" && job.district !== options.district) {
        return false;
      }
      if (options.category !== "全部" && job.category !== options.category) {
        return false;
      }
      if (!matchesSalaryFilter(job, options.salary)) return false;

      if (!keyword) return true;

      const haystack = [
        job.title,
        job.description,
        job.district,
        job.category,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(keyword);
    })
    .sort((a, b) => {
      if (a.isUrgent !== b.isUrgent) return a.isUrgent ? -1 : 1;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
}

export function isValidContactValue(value: string): boolean {
  const trimmed = value.trim();
  if (trimmed.length < 6 || trimmed.length > 20) return false;
  return /^[0-9+\-\s]+$/.test(trimmed);
}

export function formatDateTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString("zh-HK", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}
