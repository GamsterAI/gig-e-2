import type {
  Application,
  ApplicationStatus,
  CreateApplicationInput,
  CreateJobInput,
  Job,
  JobStatus,
} from "../types";
import { MockJobRepository } from "./mockJobRepository";
import { SupabaseJobRepository } from "./supabaseJobRepository";

export interface JobRepository {
  listJobs(): Promise<Job[]>;
  getJobById(id: string): Promise<Job | null>;
  createJob(input: CreateJobInput): Promise<Job>;
  updateJobStatus(id: string, status: JobStatus): Promise<void>;
  listApplicationsByJob(jobId: string): Promise<Application[]>;
  listAllApplications(): Promise<Application[]>;
  createApplication(input: CreateApplicationInput): Promise<Application>;
  updateApplicationStatus(id: string, status: ApplicationStatus): Promise<void>;
}

let repositoryInstance: JobRepository | null = null;

/**
 * MVP 預設使用 MockJobRepository。
 * 切換 Supabase：NEXT_PUBLIC_USE_SUPABASE=true + URL/ANON_KEY。
 * Supabase demo RLS 不可直接用於生產環境。
 */
export function getJobRepository(): JobRepository {
  if (!repositoryInstance) {
    const useSupabase =
      process.env.NEXT_PUBLIC_USE_SUPABASE === "true" &&
      Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
      Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

    repositoryInstance = useSupabase
      ? new SupabaseJobRepository()
      : new MockJobRepository();
  }
  return repositoryInstance;
}

export function resetJobRepository(): void {
  repositoryInstance = null;
}
