"use client";

import { ROLE_LABELS } from "@/lib/constants";
import type { UserRole } from "@/lib/types";
import { cn } from "@/lib/utils";

interface RoleSwitcherProps {
  role: UserRole;
  onChange: (role: UserRole) => void;
  ready?: boolean;
}

const ROLES: UserRole[] = ["seeker", "employer"];

export function RoleSwitcher({ role, onChange, ready = true }: RoleSwitcherProps) {
  return (
    <div
      className="inline-flex rounded-xl border border-zinc-200 bg-zinc-100 p-1"
      role="group"
      aria-label="角色切換"
    >
      {ROLES.map((item) => {
        const active = role === item;
        return (
          <button
            key={item}
            type="button"
            disabled={!ready}
            onClick={() => onChange(item)}
            className={cn(
              "min-h-9 rounded-lg px-3 text-sm font-semibold transition",
              active
                ? "bg-emerald-600 text-white shadow-sm"
                : "text-zinc-600 hover:text-zinc-900",
            )}
          >
            {ROLE_LABELS[item]}
          </button>
        );
      })}
    </div>
  );
}
