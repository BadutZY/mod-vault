import { getMods } from "@/lib/mods";
import { VAULT_URL } from "@/lib/site";

export const revalidate = 900;

export default async function sitemap() {
  const { mods } = await getMods();
  return [
    { url: VAULT_URL, changeFrequency: "daily", priority: 1 },
    ...mods.map((m) => ({
      url: `${VAULT_URL}/mod/${m.slug}`,
      ...(m.updated && { lastModified: new Date(m.updated) }),
      changeFrequency: "weekly",
      priority: 0.8,
    })),
  ];
}