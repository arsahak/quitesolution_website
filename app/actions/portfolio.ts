"use server";

const API = `${process.env.NEXT_PUBLIC_API_URL || "https://arsahak-portfoliov2-backend.vercel.app"}/api/v1`;

export type ProjectStatus =
  | "ongoing"
  | "completed"
  | "maintenance"
  | "upcoming";
export type ProjectVisibility = "draft" | "published";
export type PortfolioLinkType =
  | "website"
  | "dashboard"
  | "backend"
  | "mobile"
  | "extension"
  | "plugin";

export interface PortfolioCategoryRef {
  _id: string;
  name: string;
  slug: string;
  image?: string;
}

export interface PortfolioCategory {
  _id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  parent: string | null;
  isActive: boolean;
  productCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface PortfolioTechStack {
  frontend: string[];
  mobile: string[];
  backend: string[];
  database: string[];
  ai: string[];
  devops: string[];
}

export interface PortfolioLink {
  type: PortfolioLinkType;
  url: string;
  githubRepoUrl: string;
  googlePlayUrl: string;
  appStoreUrl: string;
}

export interface Portfolio {
  _id: string;
  title: string;
  slug: string;
  category: (string | PortfolioCategoryRef)[];
  shortDescription: string;
  overview: string;
  techStack: PortfolioTechStack;
  keyFeatures: string[];
  projectStatus: ProjectStatus;
  startDate?: string;
  endDate?: string;
  projectBudget: { amount: number; currency: "USD"; isPublic: boolean };
  projectLinks: PortfolioLink[];
  projectVideo?: { source: "upload" | "youtube"; url: string };
  featureImage: string;
  galleryImages: string[];
  isFeatured: boolean;
  isBestProject: boolean;
  visibility: ProjectVisibility;
  createdAt: string;
  updatedAt: string;
}

export interface PortfolioListResult {
  portfolios: Portfolio[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ListPortfoliosParams {
  page?: number;
  limit?: number;
  category?: string;
  search?: string;
  visibility?: ProjectVisibility;
  projectStatus?: ProjectStatus;
  isFeatured?: boolean;
  isBestProject?: boolean;
  sort?: "newest" | "oldest" | "name" | "updated";
}

interface DataResponse<T = unknown> {
  ok: boolean;
  data?: T | null;
  error?: string;
}

const normalizePortfolio = (value: any): Portfolio => ({
  ...value,
  category: Array.isArray(value?.category)
    ? value.category
    : value?.category
      ? [value.category]
      : [],
  shortDescription: value?.shortDescription || "",
  overview: value?.overview || "",
  techStack: value?.techStack || {
    frontend: [],
    mobile: [],
    backend: [],
    database: [],
    ai: [],
    devops: [],
  },
  keyFeatures: value?.keyFeatures || [],
  projectLinks: value?.projectLinks || [],
  galleryImages: value?.galleryImages || [],
  featureImage: value?.featureImage || "",
  isFeatured: value?.isFeatured ?? false,
  isBestProject: value?.isBestProject ?? false,
  visibility: value?.visibility || "draft",
});

const normalizeCategory = (value: any): PortfolioCategory => ({
  ...value,
  description: value?.description || "",
  image: value?.image || "",
  parent: value?.parent || null,
  isActive: value?.isActive ?? true,
  productCount: value?.productCount ?? 0,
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
export async function listPortfoliosAction(
  params: ListPortfoliosParams = {},
): Promise<DataResponse<PortfolioListResult>> {
  try {
    const query = new URLSearchParams();
    if (params.page) query.set("page", String(params.page));
    if (params.limit) query.set("limit", String(params.limit));
    if (params.category) query.set("category", params.category);
    if (params.search) query.set("search", params.search);
    if (params.visibility) query.set("visibility", params.visibility);
    if (params.projectStatus) query.set("projectStatus", params.projectStatus);
    if (params.isFeatured !== undefined)
      query.set("isFeatured", String(params.isFeatured));
    if (params.isBestProject !== undefined)
      query.set("isBestProject", String(params.isBestProject));
    if (params.sort) query.set("sort", params.sort);
    const qs = query.toString();
    const res = await fetch(`${API}/portfolios${qs ? `?${qs}` : ""}`, {
      cache: "no-store",
    });
    if (!res.ok) {
      const message = await parseError(res, "Failed to fetch portfolios.");
      return { ok: false, error: message };
    }
    const body = await res.json();
    const data = body.data || {};
    return {
      ok: true,
      data: {
        portfolios: (data.portfolios || []).map(normalizePortfolio),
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
export async function getPortfolioAction(
  idOrSlug: string,
): Promise<DataResponse<Portfolio>> {
  try {
    const res = await fetch(`${API}/portfolios/${idOrSlug}`, {
      cache: "no-store",
    });
    if (!res.ok) {
      const message = await parseError(res, "Failed to fetch portfolio.");
      return { ok: false, error: message };
    }
    const body = await res.json();
    return { ok: true, data: normalizePortfolio(body.data) };
  } catch {
    return { ok: false, error: "Network error. Please try again." };
  }
}

// Public route — no authentication required.
export async function listCategoriesAction(): Promise<
  DataResponse<PortfolioCategory[]>
> {
  try {
    const res = await fetch(`${API}/categories`, {
      cache: "no-store",
    });
    if (!res.ok) {
      const message = await parseError(res, "Failed to fetch categories.");
      return { ok: false, error: message };
    }
    const body = await res.json();
    const data = Array.isArray(body.data) ? body.data : [];
    return { ok: true, data: data.map(normalizeCategory) };
  } catch {
    return { ok: false, error: "Network error. Please try again." };
  }
}
