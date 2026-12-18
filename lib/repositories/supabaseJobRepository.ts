import { getSupabaseClient } from "../supabase/client";
import type {
  Application,
  ApplicationStatus,
  CreateApplicationInput,
  CreateJobInput,
  Job,
  JobStatus,
} from "../types";
import type { JobRepository } from "./jobRepository";

/**
 * Supabase-backed JobRepository.
 * 預設未啟用。啟用方式：設定 NEXT_PUBLIC_USE_SUPABASE=true
 * 以及 NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY。
 *
 * WARNING: MVP 階段使用寬鬆 demo RLS，不可直接用於生產環境。
 */
export class SupabaseJobRepository implements JobRepository {
  async listJobs(): Promise<Job[]> {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase
      .from("jobs")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;
    return (data ?? []).map(mapJobRow);
  }

  async getJobById(id: string): Promise<Job | null> {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase
      .from("jobs")
      .select("*")
      .eq("id", id)
      .maybeSingle();

    if (error) throw error;
    return data ? mapJobRow(data) : null;
  }

  async createJob(input: CreateJobInput): Promise<Job> {
    const supabase = getSupabaseClient();
    const payload = {
      title: input.title,
      category: input.category,
      pay_type: input.payType,
      pay_amount: input.payAmount,
      currency: "HKD",
      location_type: input.locationType,
      district: input.district,
      address: input.address,
      work_date: input.workDate,
      time_slot: input.timeSlot,
      is_urgent: input.isUrgent,
      headcount: input.headcount,
      description: input.description,
      requirements: input.requirements,
      employer_name: input.employerName,
      employer_contact: input.employerContact,
      status: "open",
    };

    const { data, error } = await supabase
      .from("jobs")
      .insert(payload)
      .select("*")
      .single();

    if (error) throw error;
    return mapJobRow(data);
  }

  async updateJobStatus(id: string, status: JobStatus): Promise<void> {
    const supabase = getSupabaseClient();
    const { error } = await supabase
      .from("jobs")
      .update({ status })
      .eq("id", id);
    if (error) throw error;
  }

  async listApplicationsByJob(jobId: string): Promise<Application[]> {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase
      .from("applications")
      .select("*")
      .eq("job_id", jobId)
      .order("created_at", { ascending: false });

    if (error) throw error;
    return (data ?? []).map(mapApplicationRow);
  }

  async listAllApplications(): Promise<Application[]> {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase
      .from("applications")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;
    return (data ?? []).map(mapApplicationRow);
  }

  async createApplication(
    input: CreateApplicationInput,
  ): Promise<Application> {
    const supabase = getSupabaseClient();
    const payload = {
      job_id: input.jobId,
      applicant_name: input.applicantName,
      contact_type: input.contactType,
      contact_value: input.contactValue,
      intro: input.intro,
      status: "pending",
    };

    const { data, error } = await supabase
      .from("applications")
      .insert(payload)
      .select("*")
      .single();

    if (error) throw error;
    return mapApplicationRow(data);
  }

  async updateApplicationStatus(
    id: string,
    status: ApplicationStatus,
  ): Promise<void> {
    const supabase = getSupabaseClient();
    const { error } = await supabase
      .from("applications")
      .update({ status })
      .eq("id", id);
    if (error) throw error;
  }
}

type JobRow = Record<string, unknown>;
type ApplicationRow = Record<string, unknown>;

function mapJobRow(row: JobRow): Job {
  return {
    id: String(row.id),
    title: String(row.title),
    category: row.category as Job["category"],
    payType: row.pay_type as Job["payType"],
    payAmount: Number(row.pay_amount),
    currency: "HKD",
    locationType: row.location_type as Job["locationType"],
    district: row.district as Job["district"],
    address: String(row.address ?? ""),
    workDate: String(row.work_date),
    timeSlot: String(row.time_slot),
    isUrgent: Boolean(row.is_urgent),
    headcount: Number(row.headcount),
    description: String(row.description),
    requirements: String(row.requirements ?? ""),
    employerName: String(row.employer_name),
    employerContact: String(row.employer_contact),
    status: row.status as Job["status"],
    createdAt: String(row.created_at ?? new Date().toISOString()),
  };
}

function mapApplicationRow(row: ApplicationRow): Application {
  return {
    id: String(row.id),
    jobId: String(row.job_id),
    applicantName: String(row.applicant_name),
    contactType: row.contact_type as Application["contactType"],
    contactValue: String(row.contact_value),
    intro: String(row.intro ?? ""),
    status: row.status as Application["status"],
    createdAt: String(row.created_at ?? new Date().toISOString()),
  };
}
