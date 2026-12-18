"use client";

import Link from "next/link";
import { useRole } from "@/hooks/useRole";
import { RoleSwitcher } from "./RoleSwitcher";

export function AppHeader() {
  const { role, setRole, ready } = useRole();

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="text-lg font-bold tracking-tight text-emerald-700">
          零工站
        </Link>
        <RoleSwitcher role={role} onChange={setRole} ready={ready} />
      </div>
    </header>
  );
}
