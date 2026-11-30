export type SourceId = "lupa" | "exemplo" | "remotive" | "arbeitnow" | "jobicy";

export type Job = {
  /** Unique across sources, prefixed with the source id (e.g. "remotive-123"). */
  id: string;
  source: SourceId;
  title: string;
  company: string;
  /** Brand colour for the initial-letter logo, when there is no image logo. */
  color?: string;
  logoUrl?: string;
  /** Free-text place shown to people ("Lisboa (híbrido)", "Remoto: Europa"). */
  location: string;
  /** One of DISTRICTS, or "Remoto" for worldwide remote jobs. */
  district: string;
  remote: boolean;
  /** Category id from CATEGORIES. */
  category: string;
  postedAt: string;
  salary?: { min: number; max?: number; currency: string; period: "month" | "year" };
  contract?: string;
  excerpt: string;
  /** Plain text lines. Lines starting with "- " are list items. Never HTML. */
  body: string[];
  /** Where the person applies. Undefined for jobs published on Lupa. */
  applyUrl?: string;
  featured?: boolean;
};

export type JobQuery = {
  q?: string;
  w?: string;
  date?: number;
  cats?: string[];
  locs?: string[];
  page?: number;
};
