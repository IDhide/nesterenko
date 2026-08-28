import { projects as staticProjects, type Project } from "@/lib/content";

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
