"use client";

import { useCallback, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { DEFAULT_ROLE, STORAGE_KEYS } from "@/lib/constants";
import { readJson, writeJson } from "@/lib/storage";
import type { UserRole } from "@/lib/types";

const ROLE_EVENT = "gig-board-role-change";

function isUserRole(value: unknown): value is UserRole {
  return value === "seeker" || value === "employer";
}

function getRoleSnapshot(): UserRole {
  const stored = readJson<UserRole | null>(STORAGE_KEYS.role, null);
  return isUserRole(stored) ? stored : DEFAULT_ROLE;
}

function subscribeRole(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") return () => undefined;

  const handler = () => onStoreChange();
  window.addEventListener("storage", handler);
  window.addEventListener(ROLE_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(ROLE_EVENT, handler);
  };
}

export function useRole() {
  const router = useRouter();
  const role = useSyncExternalStore(
    subscribeRole,
    getRoleSnapshot,
    () => DEFAULT_ROLE,
  );

  const setRole = useCallback(
    (next: UserRole) => {
      writeJson(STORAGE_KEYS.role, next);
      window.dispatchEvent(new Event(ROLE_EVENT));
      if (next === "employer") {
        router.push("/employer");
      } else {
        router.push("/");
      }
    },
    [router],
  );

  return { role, setRole, ready: true };
}
