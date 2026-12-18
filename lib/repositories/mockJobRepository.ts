import { STORAGE_KEYS } from "../constants";
import { MOCK_APPLICATIONS, MOCK_JOBS } from "../mock-data";
import { readJson, writeJson } from "../storage";
import type {
  Application,
  ApplicationStatus,
  CreateApplicationInput,
  CreateJobInput,
  Job,
  JobStatus,
} from "../types";
import { createId } from "../utils";
import type { JobRepository } from "./jobRepository";

export class MockJobRepository implements JobRepository {
  private ensureJobs(): Job[] {
    const stored = readJson<Job[] | null>(STORAGE_KEYS.jobs, null);
    if (!stored) {
      writeJson(STORAGE_KEYS.jobs, MOCK_JOBS);
      return [...MOCK_JOBS];
    }
    return stored;
  }

  private ensureApplications(): Application[] {
    const stored = readJson<Application[] | null>(
      STORAGE_KEYS.applications,
      null,
    );
    if (!stored) {
      writeJson(STORAGE_KEYS.applications, MOCK_APPLICATIONS);
      return [...MOCK_APPLICATIONS];
    }
    return stored;
  }

  private saveJobs(jobs: Job[]): void {
    writeJson(STORAGE_KEYS.jobs, jobs);
  }

  private saveApplications(applications: Application[]): void {
    writeJson(STORAGE_KEYS.applications, applications);
  }

  async listJobs(): Promise<Job[]> {
    return this.ensureJobs();
  }

  async getJobById(id: string): Promise<Job | null> {
    return this.ensureJobs().find((job) => job.id === id) ?? null;
  }

  async createJob(input: CreateJobInput): Promise<Job> {
    const jobs = this.ensureJobs();
    const job: Job = {
      ...input,
      id: createId("job"),
      currency: "HKD",
      status: "open",
      createdAt: new Date().toISOString(),
    };
    const next = [job, ...jobs];
    this.saveJobs(next);
    return job;
  }

  async updateJobStatus(id: string, status: JobStatus): Promise<void> {
    const jobs = this.ensureJobs();
    const next = jobs.map((job) =>
      job.id === id ? { ...job, status } : job,
    );
    this.saveJobs(next);
  }

  async listApplicationsByJob(jobId: string): Promise<Application[]> {
    return this.ensureApplications()
      .filter((app) => app.jobId === jobId)
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
  }

  async listAllApplications(): Promise<Application[]> {
    return this.ensureApplications().sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  }

  async createApplication(
    input: CreateApplicationInput,
  ): Promise<Application> {
    const applications = this.ensureApplications();
    const application: Application = {
      ...input,
      id: createId("app"),
      status: "pending",
      createdAt: new Date().toISOString(),
    };
    const next = [application, ...applications];
    this.saveApplications(next);
    return application;
  }

  async updateApplicationStatus(
    id: string,
    status: ApplicationStatus,
  ): Promise<void> {
    const applications = this.ensureApplications();
    const next = applications.map((app) =>
      app.id === id ? { ...app, status } : app,
    );
    this.saveApplications(next);
  }
}
