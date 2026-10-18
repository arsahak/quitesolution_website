"use server";

const API = `${process.env.NEXT_PUBLIC_API_URL || "https://arsahak-portfoliov2-backend.vercel.app"}/api/v1`;

export type InsightVisibility = "draft" | "published";

export interface InsightCategoryRef {
  _id: string;
  name: string;
  slug: string;
}

export interface InsightCategory {
  _id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  parent: string | null;
  isActive: boolean;
  insightCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Insight {
  _id: string;
  title: string;
  slug: string;
  category: (string | InsightCategoryRef)[];
  shortDescription: string;
  description: string;
  featureImage: string;
  isFeatured: boolean;
  visibility: InsightVisibility;
  createdAt: string;
  updatedAt: string;
}

export interface InsightListResult {
  insights: Insight[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ListInsightsParams {
  page?: number;
  limit?: number;
  category?: string;
  search?: string;
  visibility?: InsightVisibility;
  isFeatured?: boolean;
}

interface DataResponse<T = unknown> {
  ok: boolean;
  data?: T | null;
  error?: string;
}

const normalizeInsight = (value: any): Insight => ({
  ...value,
  category: Array.isArray(value?.category)
    ? value.category
    : value?.category
      ? [value.category]
      : [],
  shortDescription: value?.shortDescription || "",
  description: value?.description || "",
  featureImage: value?.featureImage || "",
  isFeatured: value?.isFeatured ?? false,
  visibility: value?.visibility || "draft",
});

const normalizeInsightCategory = (value: any): InsightCategory => ({
  ...value,
  description: value?.description || "",
  image: value?.image || "",
  parent: value?.parent || null,
  isActive: value?.isActive ?? true,
  insightCount: value?.insightCount ?? 0,
});

async function parseError(res: Response, fallback: string) {
  try {
    const body = await res.json();
    return typeof body?.message === "string" ? body.message : fallback;
  } catch {
    return fallback;
  }
}

// Public route — no authentication required.
export async function listInsightsAction(
  params: ListInsightsParams = {},
): Promise<DataResponse<InsightListResult>> {
  try {
    const query = new URLSearchParams();
    if (params.page) query.set("page", String(params.page));
    if (params.limit) query.set("limit", String(params.limit));
    if (params.category) query.set("category", params.category);
    if (params.search) query.set("search", params.search);
    if (params.visibility) query.set("visibility", params.visibility);
    if (params.isFeatured !== undefined)
      query.set("isFeatured", String(params.isFeatured));
    const qs = query.toString();
    const res = await fetch(`${API}/insights${qs ? `?${qs}` : ""}`, {
      cache: "no-store",
    });
    if (!res.ok) {
      const message = await parseError(res, "Failed to fetch insights.");
      return { ok: false, error: message };
    }
    const body = await res.json();
    const data = body.data || {};
    return {
      ok: true,
      data: {
        insights: (data.insights || []).map(normalizeInsight),
        total: data.total || 0,
        page: data.page || 1,
        limit: data.limit || 20,
        totalPages: data.totalPages || 1,
      },
    };
  } catch {
    return { ok: false, error: "Network error. Please try again." };
  }
}

// Public route — no authentication required.
export async function getInsightAction(
  idOrSlug: string,
): Promise<DataResponse<Insight>> {
  try {
    const res = await fetch(`${API}/insights/${idOrSlug}`, {
      cache: "no-store",
    });
    if (!res.ok) {
      const message = await parseError(res, "Failed to fetch insight.");
      return { ok: false, error: message };
    }
    const body = await res.json();
    return { ok: true, data: normalizeInsight(body.data) };
  } catch {
    return { ok: false, error: "Network error. Please try again." };
  }
}

// Public route — no authentication required.
export async function listInsightCategoriesAction(): Promise<
  DataResponse<InsightCategory[]>
> {
  try {
    const res = await fetch(`${API}/insight-categories`, {
      cache: "no-store",
    });
    if (!res.ok) {
      const message = await parseError(
        res,
        "Failed to fetch insight categories.",
      );
      return { ok: false, error: message };
    }
    const body = await res.json();
    const data = Array.isArray(body.data) ? body.data : [];
    return { ok: true, data: data.map(normalizeInsightCategory) };
  } catch {
    return { ok: false, error: "Network error. Please try again." };
  }
}
