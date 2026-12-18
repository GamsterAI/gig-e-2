import type {
  ApplicationStatus,
  CategoryFilter,
  ContactType,
  DistrictFilter,
  HongKongDistrict,
  JobCategory,
  JobStatus,
  PayType,
  SalaryFilter,
  UserRole,
} from "./types";

export const STORAGE_KEYS = {
  role: "gig-board-role",
  jobs: "gig-board-jobs",
  applications: "gig-board-applications",
} as const;

export const DEFAULT_ROLE: UserRole = "seeker";

export const HONG_KONG_DISTRICTS: HongKongDistrict[] = [
  "中西區",
  "灣仔",
  "東區",
  "南區",
  "油尖旺",
  "深水埗",
  "九龍城",
  "黃大仙",
  "觀塘",
  "葵青",
  "荃灣",
  "屯門",
  "元朗",
  "北區",
  "大埔",
  "沙田",
  "西貢",
  "離島",
];

export const JOB_CATEGORIES: JobCategory[] = [
  "餐飲",
  "活動支援",
  "設計外包",
  "搬運",
  "零售",
  "其他",
];

export const DISTRICT_FILTERS: DistrictFilter[] = [
  "全部",
  "遠端",
  ...HONG_KONG_DISTRICTS,
];

export const CATEGORY_FILTERS: CategoryFilter[] = ["全部", ...JOB_CATEGORIES];

export const SALARY_FILTERS: SalaryFilter[] = [
  "全部",
  "$50 以下",
  "$50–$80",
  "$80–$120",
  "$120 以上",
];

export const PAY_TYPE_LABELS: Record<PayType, string> = {
  hourly: "時薪",
  daily: "日薪",
};

export const JOB_STATUS_LABELS: Record<JobStatus, string> = {
  open: "招聘中",
  filled: "已額滿",
};

export const APPLICATION_STATUS_LABELS: Record<ApplicationStatus, string> = {
  pending: "待審核",
  hired: "已錄取",
  full: "已額滿",
};

export const CONTACT_TYPE_LABELS: Record<ContactType, string> = {
  whatsapp: "WhatsApp",
  phone: "電話",
};

export const ROLE_LABELS: Record<UserRole, string> = {
  seeker: "求職者",
  employer: "雇主",
};
