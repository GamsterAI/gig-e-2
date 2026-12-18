"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { CONTACT_TYPE_LABELS } from "@/lib/constants";
import type { ContactType, CreateApplicationInput } from "@/lib/types";
import { isValidContactValue } from "@/lib/utils";

interface ApplyFormProps {
  jobId: string;
  onSubmit: (input: CreateApplicationInput) => Promise<void>;
  onCancel: () => void;
}

export function ApplyForm({ jobId, onSubmit, onCancel }: ApplyFormProps) {
  const [applicantName, setApplicantName] = useState("");
  const [contactType, setContactType] = useState<ContactType>("whatsapp");
  const [contactValue, setContactValue] = useState("");
  const [intro, setIntro] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);

    const name = applicantName.trim();
    const contact = contactValue.trim();
    const introText = intro.trim();

    if (!name) {
      setError("請填寫姓名。");
      return;
    }
    if (!contact) {
      setError("請填寫聯絡方式。");
      return;
    }
    if (!isValidContactValue(contact)) {
      setError("聯絡方式只可包含數字、空格、+、-，長度需為 6–20。");
      return;
    }
    if (introText.length > 300) {
      setError("自我介紹最多 300 字。");
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit({
        jobId,
        applicantName: name,
        contactType,
        contactValue: contact,
        intro: introText,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "應徵失敗，請稍後再試。");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="mb-1.5 block text-sm font-medium text-zinc-800">
          姓名 <span className="text-rose-600">*</span>
        </label>
        <input
          type="text"
          value={applicantName}
          onChange={(event) => setApplicantName(event.target.value)}
          placeholder="你的姓名"
          className="min-h-11 w-full rounded-xl border border-zinc-300 px-3 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
          required
        />
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-zinc-800">
          聯絡方式類型 <span className="text-rose-600">*</span>
        </label>
        <select
          value={contactType}
          onChange={(event) =>
            setContactType(event.target.value as ContactType)
          }
          className="min-h-11 w-full rounded-xl border border-zinc-300 px-3 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
        >
          <option value="whatsapp">{CONTACT_TYPE_LABELS.whatsapp}</option>
          <option value="phone">{CONTACT_TYPE_LABELS.phone}</option>
        </select>
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-zinc-800">
          聯絡方式 <span className="text-rose-600">*</span>
        </label>
        <input
          type="text"
          value={contactValue}
          onChange={(event) => setContactValue(event.target.value)}
          placeholder="例如：9123 4567"
          className="min-h-11 w-full rounded-xl border border-zinc-300 px-3 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
          required
        />
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-zinc-800">
          簡短自我介紹
        </label>
        <textarea
          value={intro}
          onChange={(event) => setIntro(event.target.value)}
          placeholder="簡單介紹你的經驗或可上班時間"
          maxLength={300}
          rows={4}
          className="w-full rounded-xl border border-zinc-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
        />
        <p className="mt-1 text-right text-xs text-zinc-500">
          {intro.length}/300
        </p>
      </div>

      {error ? (
        <p className="rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-700">
          {error}
        </p>
      ) : null}

      <div className="flex gap-2">
        <Button
          type="button"
          variant="secondary"
          fullWidth
          onClick={onCancel}
          disabled={submitting}
        >
          返回
        </Button>
        <Button type="submit" fullWidth disabled={submitting}>
          {submitting ? "送出中…" : "送出應徵"}
        </Button>
      </div>
    </form>
  );
}
