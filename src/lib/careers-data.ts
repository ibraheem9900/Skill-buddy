export type Department = "Technology" | "Design" | "Marketing" | "Customer Support" | "Operations" | "Finance" | "Legal" | "People & HR";
export type JobType = "Full-time" | "Part-time" | "Contract" | "Internship";
export type ExperienceLevel = "Junior" | "Mid-level" | "Senior" | "Lead / Manager";
export type OfficeLocation = "Remote" | "Tallinn, Estonia" | "Riga, Latvia" | "Vilnius, Lithuania" | "London, UK";

export type Job = {
  id: string;
  title: string;
  department: Department;
  locations: OfficeLocation[];
  jobType: JobType;
  level: ExperienceLevel;
  salaryMin: number;
  salaryMax: number;
  skills: string[];
  shortDescription: string;
  longDescription: string;
  whatYoullDo: string[];
  requirements: string[];
  niceToHave: string[];
  postedDaysAgo: number;
};

export const WHAT_WE_OFFER = [
  "Remote-first, flexible working culture",
  "Competitive salary with performance bonuses",
  "Comprehensive health & dental insurance",
  "€1,500/year personal learning & development budget",
  "28 days paid holiday + public holidays",
  "Stock option plan for senior roles",
  "Home office setup allowance (€500)",
  "Team retreats twice a year across the Baltics",
];

function slugify(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

/* No open positions are published yet — the page renders a translated
   empty state instead of invented sample listings. */
export const JOBS: Job[] = [];


export function getJob(idOrSlug: string): Job | undefined {
  return JOBS.find((j) => j.id === idOrSlug);
}

export const DEPARTMENTS: Department[] = ["Technology", "Design", "Marketing", "Customer Support", "Operations", "Finance", "Legal", "People & HR"];

export const OFFICE_LOCATIONS: OfficeLocation[] = ["Remote", "Tallinn, Estonia", "Riga, Latvia", "Vilnius, Lithuania", "London, UK"];

export const DEPT_COLORS: Record<Department, string> = {
  "Technology": "bg-blue-500/15 text-blue-600 dark:text-blue-400",
  "Design": "bg-purple-500/15 text-purple-600 dark:text-purple-400",
  "Marketing": "bg-amber-500/15 text-amber-600 dark:text-amber-400",
  "Customer Support": "bg-teal-500/15 text-teal-600 dark:text-teal-400",
  "Operations": "bg-slate-500/15 text-slate-600 dark:text-slate-400",
  "Finance": "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
  "Legal": "bg-red-500/15 text-red-600 dark:text-red-400",
  "People & HR": "bg-pink-500/15 text-pink-600 dark:text-pink-400",
};

export const JOB_TYPE_COLORS: Record<JobType, string> = {
  "Full-time": "bg-primary/15 text-primary",
  "Part-time": "bg-blue-500/15 text-blue-600 dark:text-blue-400",
  "Contract": "bg-amber-500/15 text-amber-600 dark:text-amber-400",
  "Internship": "bg-purple-500/15 text-purple-600 dark:text-purple-400",
};
