import {
  projects as staticProjects,
  reviews as staticReviews,
  type Project,
  type Review,
} from "@/lib/content";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

/**
 * Проекты из админ-панели (Django). Если бэкенд недоступен,
 * сайт работает на статическом контенте.
 */
export async function getProjects(): Promise<Project[]> {
  try {
    const res = await fetch(`${API_URL}/api/projects/`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) throw new Error(`API ${res.status}`);
    const data = (await res.json()) as { projects: Omit<Project, "description" | "gallery">[] };
    const fromDb: Project[] = data.projects.map((p) => ({
      description: [],
      gallery: [],
      ...p,
    }));
    // Статические кейсы остаются, проекты из админки добавляются к ним
    const staticSlugs = new Set(staticProjects.map((p) => p.slug));
    return [
      ...staticProjects,
      ...fromDb.filter((p) => !staticSlugs.has(p.slug)),
    ];
  } catch {
    return staticProjects;
  }
}

export async function getProject(slug: string): Promise<Project | undefined> {
  const fromDb = await fetchProjectFromApi(slug);
  if (fromDb) return fromDb;
  return staticProjects.find((p) => p.slug === slug);
}

async function fetchProjectFromApi(slug: string): Promise<Project | undefined> {
  try {
    const res = await fetch(`${API_URL}/api/projects/${slug}/`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return undefined;
    const data = (await res.json()) as Project;
    return { ...data, beforeAfter: data.beforeAfter ?? undefined };
  } catch {
    return undefined;
  }
}

/** Отзывы из админки; если бэкенд недоступен — статические. */
export async function getReviews(): Promise<Review[]> {
  try {
    const res = await fetch(`${API_URL}/api/reviews/`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) throw new Error(`API ${res.status}`);
    const data = (await res.json()) as { reviews: Review[] };
    return data.reviews;
  } catch {
    return staticReviews;
  }
}

export type SiteSettings = {
  hero_subtitle: string;
  about_text: string;
  philosophy_p1: string;
  philosophy_p2: string;
  packages: { title: string; essence: string; items: string[] }[];
  stages: { word: string; title: string; text: string }[];
  contacts: {
    email: string;
    telegram: string;
    whatsapp: string;
    instagram: string;
    max: string;
  };
  images: {
    portrait: string | null;
    hero_poster: string | null;
    contact_bg: string | null;
  };
};

/** Тексты и изображения сайта из админки; null — бэкенд недоступен, работаем на статике. */
export async function getSettings(): Promise<SiteSettings | null> {
  try {
    const res = await fetch(`${API_URL}/api/settings/`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) throw new Error(`API ${res.status}`);
    return (await res.json()) as SiteSettings;
  } catch {
    return null;
  }
}

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  cover: string | null;
  published_at: string;
  text?: string[];
};

export async function getArticles(): Promise<Article[]> {
  try {
    const res = await fetch(`${API_URL}/api/articles/`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) throw new Error(`API ${res.status}`);
    const data = (await res.json()) as { articles: Article[] };
    return data.articles;
  } catch {
    return [];
  }
}

export async function getArticle(slug: string): Promise<Article | undefined> {
  try {
    const res = await fetch(`${API_URL}/api/articles/${slug}/`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return undefined;
    return (await res.json()) as Article;
  } catch {
    return undefined;
  }
}
