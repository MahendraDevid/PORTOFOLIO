export type DesignCategory =
  | "All"
  | "UI/UX - GasMancing"
  | "UI/UX - Clash Combo"
  | "GCC Indonesia"
  | "BEM KEMAKOM (Ketua Biro 2026)"
  | "BEM KEMAKOM (Staff Kreatif 2025)";

export interface CategorySocialLink {
  handle: string;
  url: string;
  label: string;
}

export interface DesignWorkItem {
  id: string;
  title: string;
  category: Exclude<DesignCategory, "All">;
  role: string;
  client: string;
  year: string;
  image: string;
  tools: string[];
  caption: string;
  isSignature?: boolean;
  externalUrl?: string;
  externalLabel?: string;
}

export declare const DESIGN_CATEGORIES: DesignCategory[];
export declare const CATEGORY_SOCIAL_LINKS: Record<string, CategorySocialLink>;
export declare const DESIGN_GALLERY: DesignWorkItem[];
