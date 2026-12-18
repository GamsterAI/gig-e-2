export type JobCategory =
  | "餐飲"
  | "活動支援"
  | "設計外包"
  | "搬運"
  | "零售"
  | "其他";

export type PayType = "hourly" | "daily";

export type LocationType = "onsite" | "remote";

export type JobStatus = "open" | "filled";

export type ApplicationStatus = "pending" | "hired" | "full";

export type ContactType = "whatsapp" | "phone";

export type HongKongDistrict =
  | "中西區"
  | "灣仔"
  | "東區"
  | "南區"
  | "油尖旺"
  | "深水埗"
  | "九龍城"
  | "黃大仙"
  | "觀塘"
  | "葵青"
  | "荃灣"
  | "屯門"
  | "元朗"
  | "北區"
  | "大埔"
  | "沙田"
  | "西貢"
  | "離島";

export type UserRole = "seeker" | "employer";

export interface Job {
  id: string;
  title: string;
  category: JobCategory;
  payType: PayType;
  payAmount: number;
  currency: "HKD";
  locationType: LocationType;
  district: HongKongDistrict | "遠端";
  address: string;
  workDate: string;
  timeSlot: string;
  isUrgent: boolean;
  headcount: number;
  description: string;
  requirements: string;
  employerName: string;
  employerContact: string;
  status: JobStatus;
  createdAt: string;
}

export interface Application {
  id: string;
  jobId: string;
  applicantName: string;
  contactType: ContactType;
  contactValue: string;
  intro: string;
  status: ApplicationStatus;
  createdAt: string;
}

export interface CreateJobInput {
  title: string;
  category: JobCategory;
  payType: PayType;
  payAmount: number;
  locationType: LocationType;
  district: HongKongDistrict | "遠端";
  address: string;
  workDate: string;
  timeSlot: string;
  isUrgent: boolean;
  headcount: number;
  description: string;
  requirements: string;
  employerName: string;
  employerContact: string;
}

export interface CreateApplicationInput {
  jobId: string;
  applicantName: string;
  contactType: ContactType;
  contactValue: string;
  intro: string;
}

export type SalaryFilter =
  | "全部"
  | "$50 以下"
  | "$50–$80"
  | "$80–$120"
  | "$120 以上";

export type DistrictFilter = "全部" | "遠端" | HongKongDistrict;

export type CategoryFilter = "全部" | JobCategory;
