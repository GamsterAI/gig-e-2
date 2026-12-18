"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import {
  HONG_KONG_DISTRICTS,
  JOB_CATEGORIES,
  PAY_TYPE_LABELS,
} from "@/lib/constants";
import type {
  CreateJobInput,
  HongKongDistrict,
  JobCategory,
  LocationType,
  PayType,
} from "@/lib/types";

interface EmployerJobFormProps {
  onCreate: (input: CreateJobInput) => Promise<void>;
}

const initialForm = {
  title: "",
  category: "餐飲" as JobCategory,
  payType: "hourly" as PayType,
  payAmount: "",
  locationType: "onsite" as LocationType,
  district: "灣仔" as HongKongDistrict | "遠端",
  address: "",
  workDate: "",
  timeSlot: "",
  headcount: "1",
  isUrgent: false,
  description: "",
  requirements: "",
  employerName: "",
  employerContact: "",
};

export function EmployerJobForm({ onCreate }: EmployerJobFormProps) {
  const { showToast } = useToast();
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  function updateField<K extends keyof typeof form>(
    key: K,
    value: (typeof form)[K],
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);

    const title = form.title.trim();
    const payAmount = Number(form.payAmount);
    const headcount = Number(form.headcount);
    const timeSlot = form.timeSlot.trim();
    const description = form.description.trim();
    const employerName = form.employerName.trim();
    const employerContact = form.employerContact.trim();

    if (!title) {
      setError("請填寫工作標題。");
      return;
    }
    if (!Number.isFinite(payAmount) || payAmount <= 0) {
      setError("請填寫有效的薪資金額。");
      return;
    }
    if (form.locationType === "onsite" && !form.district) {
      setError("請選擇地區。");
      return;
    }
    if (!form.workDate) {
      setError("請選擇工作日期。");
      return;
    }
    if (!timeSlot) {
      setError("請填寫工作時段。");
      return;
    }
    if (!Number.isFinite(headcount) || headcount < 1) {
      setError("招聘人數最少為 1。");
      return;
    }
    if (!description) {
      setError("請填寫工作描述。");
      return;
    }
    if (!employerName) {
      setError("請填寫雇主名稱。");
      return;
    }
    if (!employerContact) {
      setError("請填寫雇主聯絡方式。");
      return;
    }

    const district =
      form.locationType === "remote" ? "遠端" : form.district;

    setSubmitting(true);
    try {
      await onCreate({
        title,
        category: form.category,
        payType: form.payType,
        payAmount,
        locationType: form.locationType,
        district,
        address: form.address.trim(),
        workDate: form.workDate,
        timeSlot,
        isUrgent: form.isUrgent,
        headcount,
        description,
        requirements: form.requirements.trim(),
        employerName,
        employerContact,
      });
      showToast("職缺已發布。");
      setForm(initialForm);
    } catch (err) {
      setError(err instanceof Error ? err.message : "發布失敗，請稍後再試。");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Field label="工作標題" required>
        <input
          type="text"
          value={form.title}
          onChange={(e) => updateField("title", e.target.value)}
          className={inputClass}
          placeholder="例如：週末咖啡店侍應"
        />
      </Field>

      <Field label="工作類型" required>
        <select
          value={form.category}
          onChange={(e) =>
            updateField("category", e.target.value as JobCategory)
          }
          className={inputClass}
        >
          {JOB_CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="薪資類型" required>
          <select
            value={form.payType}
            onChange={(e) => updateField("payType", e.target.value as PayType)}
            className={inputClass}
          >
            <option value="hourly">{PAY_TYPE_LABELS.hourly}</option>
            <option value="daily">{PAY_TYPE_LABELS.daily}</option>
          </select>
        </Field>
        <Field label="薪資金額" required>
          <input
            type="number"
            min={1}
            value={form.payAmount}
            onChange={(e) => updateField("payAmount", e.target.value)}
            className={inputClass}
            placeholder="例如：70"
          />
        </Field>
      </div>

      <Field label="地點類型" required>
        <select
          value={form.locationType}
          onChange={(e) => {
            const next = e.target.value as LocationType;
            updateField("locationType", next);
            if (next === "remote") {
              updateField("district", "遠端");
            } else if (form.district === "遠端") {
              updateField("district", "灣仔");
            }
          }}
          className={inputClass}
        >
          <option value="onsite">指定地區</option>
          <option value="remote">遠端</option>
        </select>
      </Field>

      {form.locationType === "onsite" ? (
        <Field label="地區" required>
          <select
            value={form.district}
            onChange={(e) =>
              updateField(
                "district",
                e.target.value as HongKongDistrict | "遠端",
              )
            }
            className={inputClass}
          >
            {HONG_KONG_DISTRICTS.map((district) => (
              <option key={district} value={district}>
                {district}
              </option>
            ))}
          </select>
        </Field>
      ) : null}

      <Field label="詳細地址">
        <input
          type="text"
          value={form.address}
          onChange={(e) => updateField("address", e.target.value)}
          className={inputClass}
          placeholder="例如：軒尼詩道 128 號"
          disabled={form.locationType === "remote"}
        />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="工作日期" required>
          <input
            type="date"
            value={form.workDate}
            onChange={(e) => updateField("workDate", e.target.value)}
            className={inputClass}
          />
        </Field>
        <Field label="工作時段" required>
          <input
            type="text"
            value={form.timeSlot}
            onChange={(e) => updateField("timeSlot", e.target.value)}
            className={inputClass}
            placeholder="例如：09:00–18:00"
          />
        </Field>
      </div>

      <Field label="招聘人數" required>
        <input
          type="number"
          min={1}
          value={form.headcount}
          onChange={(e) => updateField("headcount", e.target.value)}
          className={inputClass}
        />
      </Field>

      <label className="flex min-h-11 items-center gap-3 rounded-xl border border-zinc-200 bg-white px-3 text-sm text-zinc-800">
        <input
          type="checkbox"
          checked={form.isUrgent}
          onChange={(e) => updateField("isUrgent", e.target.checked)}
          className="h-4 w-4 rounded border-zinc-300 text-emerald-600 focus:ring-emerald-500"
        />
        是否急徵
      </label>

      <Field label="工作描述" required>
        <textarea
          value={form.description}
          onChange={(e) => updateField("description", e.target.value)}
          className={textareaClass}
          rows={4}
          placeholder="說明工作內容與注意事項"
        />
      </Field>

      <Field label="要求條件">
        <textarea
          value={form.requirements}
          onChange={(e) => updateField("requirements", e.target.value)}
          className={textareaClass}
          rows={3}
          placeholder="例如：需要相關經驗、語言能力等"
        />
      </Field>

      <Field label="雇主名稱" required>
        <input
          type="text"
          value={form.employerName}
          onChange={(e) => updateField("employerName", e.target.value)}
          className={inputClass}
          placeholder="公司或負責人名稱"
        />
      </Field>

      <Field label="雇主聯絡方式" required>
        <input
          type="text"
          value={form.employerContact}
          onChange={(e) => updateField("employerContact", e.target.value)}
          className={inputClass}
          placeholder="例如：9123 4567"
        />
      </Field>

      {error ? (
        <p className="rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-700">
          {error}
        </p>
      ) : null}

      <Button type="submit" fullWidth disabled={submitting}>
        {submitting ? "發布中…" : "發布職缺"}
      </Button>
    </form>
  );
}

const inputClass =
  "min-h-11 w-full rounded-xl border border-zinc-300 bg-white px-3 text-sm text-zinc-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200 disabled:bg-zinc-100";

const textareaClass =
  "w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200";

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-zinc-800">
        {label}
        {required ? <span className="text-rose-600"> *</span> : null}
      </span>
      {children}
    </label>
  );
}
