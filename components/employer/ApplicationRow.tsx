"use client";

import { StatusSelect } from "@/components/ui/StatusSelect";
import { CONTACT_TYPE_LABELS } from "@/lib/constants";
import type { Application, ApplicationStatus } from "@/lib/types";
import { formatDateTime } from "@/lib/utils";

interface ApplicationRowProps {
  application: Application;
  onStatusChange: (id: string, status: ApplicationStatus) => Promise<void>;
}

export function ApplicationRow({
  application,
  onStatusChange,
}: ApplicationRowProps) {
  return (
    <div className="space-y-3 rounded-xl border border-zinc-200 bg-zinc-50 p-3">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="font-semibold text-zinc-900">
            {application.applicantName}
          </p>
          <p className="mt-1 text-sm text-zinc-600">
            {CONTACT_TYPE_LABELS[application.contactType]}：
            {application.contactValue}
          </p>
        </div>
        <p className="text-xs text-zinc-500">
          {formatDateTime(application.createdAt)}
        </p>
      </div>

      {application.intro ? (
        <p className="text-sm leading-6 text-zinc-700">{application.intro}</p>
      ) : (
        <p className="text-sm text-zinc-400">未填寫自我介紹</p>
      )}

      <StatusSelect
        value={application.status}
        onChange={(status) => onStatusChange(application.id, status)}
      />
    </div>
  );
}
