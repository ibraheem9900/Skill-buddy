/**
 * Jobs API module — GET /api/v1/jobs (see the backend OpenAPI spec).
 *
 * The endpoint requires an OAuth2 bearer token and returns only jobs the caller
 * may see: JobListResponse carries title, request_type, status, timing and
 * price, but no category name, location or bid count. The UI therefore renders
 * only those fields — nothing is filled in with placeholder data.
 *
 * Guests get 401 "Not authenticated", which the page turns into an empty state
 * rather than invented listings.
 */

import { apiClient } from "@/lib/api-client";

/** Row shape returned by GET /api/v1/jobs (only the fields the UI uses). */
interface ApiJob {
  id: number;
  title: string;
  request_type: "URGENT" | "REGULAR";
  status: string;
  is_urgent: boolean;
  is_bidding_open: boolean;
  final_price: string | null;
  created_at: string;
}

/** Display shape used by the jobs page. */
export interface Job {
  id: string;
  title: string;
  requestType: "URGENT" | "REGULAR";
  status: string;
  isBiddingOpen: boolean;
  /** Parsed final_price; null when the job has no agreed price yet. */
  price: number | null;
  createdAt: string | null;
}

function toJob(api: ApiJob): Job {
  const price = api.final_price == null ? null : Number(api.final_price);
  return {
    id: String(api.id),
    title: api.title,
    requestType: api.is_urgent ? "URGENT" : api.request_type,
    status: api.status,
    isBiddingOpen: api.is_bidding_open,
    price: price != null && Number.isFinite(price) ? price : null,
    createdAt: api.created_at ?? null,
  };
}

export const jobsApi = {
  /** List jobs visible to the current session. Throws on 401/network failure. */
  list: async (): Promise<Job[]> => {
    const rows = await apiClient.get<ApiJob[]>("/api/v1/jobs?limit=50");
    return Array.isArray(rows) ? rows.map(toJob) : [];
  },
};
