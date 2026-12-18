"use client";

import { useState } from "react";
import { ApplyForm } from "@/components/jobs/ApplyForm";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import {
  CONTACT_TYPE_LABELS,
  JOB_STATUS_LABELS,
} from "@/lib/constants";
import type { CreateApplicationInput, Job } from "@/lib/types";
import { formatPay } from "@/lib/utils";

interface JobDetailModalProps {
  job: Job | null;
  open: boolean;
  onClose: () => void;
  onApply: (input: CreateApplicationInput) => Promise<void>;
}

export function JobDetailModal({
  job,
  open,
  onClose,
  onApply,
}: JobDetailModalProps) {
  const { showToast } = useToast();
  const [showApplyForm, setShowApplyForm] = useState(false);

  function handleClose() {
    setShowApplyForm(false);
    onClose();
  }

  async function handleApply(input: CreateApplicationInput) {
    await onApply(input);
    showToast("應徵已送出，雇主將盡快聯絡你。");
    setShowApplyForm(false);
    onClose();
  }

  if (!job) return null;

  const isFilled = job.status === "filled";

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title={showApplyForm ? "一鍵應徵" : "職缺詳情"}
    >
      {showApplyForm ? (
        <ApplyForm
          jobId={job.id}
          onSubmit={handleApply}
          onCancel={() => setShowApplyForm(false)}
        />
      ) : (
        <div className="space-y-4">
          <div>
            <h3 className="text-xl font-bold text-zinc-900">{job.title}</h3>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {job.isUrgent ? <Badge tone="rose">急徵</Badge> : null}
              <Badge tone="emerald">{job.category}</Badge>
              <Badge tone={isFilled ? "rose" : "sky"}>
                {JOB_STATUS_LABELS[job.status]}
              </Badge>
            </div>
          </div>

          <dl className="space-y-2 text-sm">
            <DetailRow label="薪資" value={formatPay(job.payAmount, job.payType)} />
            <DetailRow label="地點" value={job.district} />
            {job.address ? (
              <DetailRow label="詳細地址" value={job.address} />
            ) : null}
            <DetailRow label="工作日期" value={job.workDate} />
            <DetailRow label="工作時段" value={job.timeSlot} />
            <DetailRow label="招聘人數" value={`${job.headcount} 人`} />
            <DetailRow label="雇主名稱" value={job.employerName} />
            <DetailRow label="雇主聯絡方式" value={job.employerContact} />
          </dl>

          <section>
            <h4 className="mb-1 text-sm font-semibold text-zinc-900">工作描述</h4>
            <p className="whitespace-pre-wrap text-sm leading-6 text-zinc-700">
              {job.description}
            </p>
          </section>

          {job.requirements ? (
            <section>
              <h4 className="mb-1 text-sm font-semibold text-zinc-900">
                要求條件
              </h4>
              <p className="whitespace-pre-wrap text-sm leading-6 text-zinc-700">
                {job.requirements}
              </p>
            </section>
          ) : null}

          <Button
            fullWidth
            disabled={isFilled}
            onClick={() => setShowApplyForm(true)}
          >
            {isFilled ? "已額滿" : "一鍵應徵"}
          </Button>

          <p className="text-center text-xs text-zinc-400">
            聯絡類型說明：{CONTACT_TYPE_LABELS.whatsapp}／
            {CONTACT_TYPE_LABELS.phone}
          </p>
        </div>
      )}
    </Modal>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-3">
      <dt className="w-24 shrink-0 text-zinc-500">{label}</dt>
      <dd className="font-medium text-zinc-900">{value}</dd>
    </div>
  );
}
