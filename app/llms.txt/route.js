import { getMods } from "@/lib/mods";
import { VAULT_URL, MAIN_URL, MODRINTH_URL, CURSEFORGE_URL, GITHUB_URL } from "@/lib/site";
import { DESCRIPTION } from "@/lib/seo";

export const revalidate = 900;

export async function GET() {
  const { mods } = await getMods();
  const text = `# Mod Vault by BadutZY

> ${DESCRIPTION}

Mod Vault is the official Minecraft mod catalog of Rizky Maulana Putra (BadutZY). It is part of his portfolio website, ${MAIN_URL}. Not affiliated with Mojang or Microsoft.

## Mods
${mods.map((m) => `- [${m.name}](${VAULT_URL}/mod/${m.slug}): ${m.summary}${m.loaders.length ? ` Loaders: ${m.loaders.join(", ")}.` : ""}`).join("\n")}

## Links
- [Portfolio](${MAIN_URL})
- [Modrinth](${MODRINTH_URL})
- [CurseForge](${CURSEFORGE_URL})
- [GitHub](${GITHUB_URL})
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}