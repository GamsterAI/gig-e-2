import { JobList } from "@/components/jobs/JobList";

export default function HomePage() {
  return (
    <div className="space-y-4">
      <section>
        <h1 className="text-2xl font-bold text-zinc-900">職缺列表</h1>
        <p className="mt-1 text-sm text-zinc-600">
          搜尋與篩選適合你的零工，一鍵應徵。
        </p>
      </section>
      <JobList />
    </div>
  );
}
